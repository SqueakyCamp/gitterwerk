#!/usr/bin/env python3
"""Rendert die PDFs aus source/ als WebP und legt sie AES-GCM-verschluesselt nach site/slides/.
Folien und Skripte gehoeren den Vortragenden (Uni Wien) und landen nicht im Klartext im oeffentlichen Repo.
Ordnet ausserdem jede beschriftete Folie (Vorlesungsnotizen) automatisch der sauberen Folie zu."""
import io, json, re, secrets, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import pymupdf
from PIL import Image
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "source", ROOT / "site/slides"
ITERS = 200_000
# id -> (Datei, Name); neue Kapitel hier ergaenzen
DOCS = {
    "z": ("Chapter00-PdM_26.pdf", "Einführung & Organisation"),
    "a": ("Kapitel_1_PdM_Kristallstruktur_Symmetrie_Defekte.pdf", "Kristallstruktur, Symmetrie, Defekte"),
    "b": ("Kapitel_2_PdM_Strukturbestimmung_Beugungsmethoden.pdf", "Strukturbestimmung, Beugung"),
    "c": ("Chapter03-PdM_26.pdf", "Kristallzüchtung, Schrödinger, Bindungen"),
    "d": ("Chapter04-PdM_26.pdf", "Metalle: Drude & Sommerfeld"),
    "e": ("Chapter05-PdM_26.pdf", "Periodisches Potential, Bänder"),
    "f": ("Chapter06-PdM_26.pdf", "Elektronendynamik"),
    "g": ("Fundamentalgleichung.pdf", "Fundamentalgleichung (Skript mF)"),
}
NOTES = {  # id -> (Datei, Name, zugehoeriges Dokument)
    "nkz": ("Chapter03-PdM_26_Kristallzuechtung.pdf", "Notizen Kristallzüchtung", "c"),
    "n0411": ("Chapter03-PdM_26_04-11.pdf", "Notizen 4.11.", "c"),
    "n0911": ("Chapter03-PdM_26_09-11.pdf", "Notizen 9.11.", "c"),
    "n1111": ("Chapter03-PdM_26_11-11.pdf", "Notizen 11.11.", "c"),
    "n1611": ("Chapter04-PdM_26_mF-16-11.pdf", "Notizen 16.11.", "d"),
    "n1811": ("Chapter04-PdM_26_mF-18-11.pdf", "Notizen 18.11.", "d"),
    "n2311": ("Chapter04-PdM_26_mF-23-11.pdf", "Notizen 23.11.", "d"),
    "n2511": ("Chapter04-PdM_26_mF-25-11.pdf", "Notizen 25.11.", "d"),
    "n3011": ("Chapter05-PdM_26_mF-30-11.pdf", "Notizen 30.11.", "e"),
    "n0212": ("Chapter05-PdM_26_mF-02-12.pdf", "Notizen 2.12.", "e"),
    "n0712": ("Chapter05-PdM_26_mF-07-12.pdf", "Notizen 7.12.", "e"),
    "n0912": ("Chapter05-PdM_26_mF-09-12.pdf", "Notizen 9.12.", "e"),
    "n1412": ("Chapter05-PdM_26_mF-14-12.pdf", "Notizen 14.12.", "e"),
    "n1612": ("Chapter06-PdM_26_mF-16-12.pdf", "Notizen 16.12.", "f"),
}
SCRIPTS = {
    "band": ("Bandstruktur_upload.pdf", "Bandstruktur.py"),
    "bz1": ("BZ_fcc_bcc_sc.pdf", "BZ_fcc_bcc_sc.py"),
    "bz23": ("BZ2+3_fcc_bcc_sc.pdf", "BZ2+3_fcc_bcc_sc.py"),
}


def clean(t):
    lines = [s.strip() for s in t.splitlines()]
    return " ".join(s for s in lines if s and not re.match(r"Physik der Materie II - Festk|\d+\. \w+ 20\d\d$|\d+ / \d+$|\d{1,3}$", s))


def seal(key, b):
    iv = secrets.token_bytes(12)
    return iv + AESGCM(key).encrypt(iv, b, None)


def render(job):
    key, did, fn, pages = job
    pdf = pymupdf.open(SRC / fn)
    size = 0
    for i in pages:
        p = pdf[i]
        m = 1300 / p.rect.width
        pix = p.get_pixmap(matrix=pymupdf.Matrix(m, m), alpha=False)
        buf = io.BytesIO()
        Image.frombytes("RGB", (pix.width, pix.height), pix.samples).save(buf, "WEBP", quality=68, method=4)
        (OUT / did / f"{i+1:03d}.bin").write_bytes(seal(key, buf.getvalue()))
        size += buf.tell()
    return size


def main():
    pw = (ROOT / ".slide-passphrase").read_text().strip().encode()
    OUT.mkdir(parents=True, exist_ok=True)
    sf = OUT / "salt.txt"
    if not sf.exists():
        sf.write_text(secrets.token_bytes(16).hex())
    key = PBKDF2HMAC(hashes.SHA256(), 32, bytes.fromhex(sf.read_text().strip()), ITERS).derive(pw)
    (OUT / "check.bin").write_bytes(seal(key, b"gitterwerk-ok"))
    texts, man, jobs = {}, {"iters": ITERS, "docs": {}, "notes": {}, "map": {}, "scripts": {}}, []
    for did, spec in {**DOCS, **NOTES}.items():
        pdf = pymupdf.open(SRC / spec[0])
        (OUT / did).mkdir(exist_ok=True)
        texts[did] = {i + 1: clean(p.get_text()) for i, p in enumerate(pdf)}
        man["notes" if did in NOTES else "docs"][did] = {"name": spec[1], "pages": len(pdf), **({"of": spec[2]} if did in NOTES else {})}
        jobs += [(key, did, spec[0], range(s, min(s + 6, len(pdf)))) for s in range(0, len(pdf), 6)]
    words = lambda t: set(re.findall(r"\w{3,}", t.lower()))
    for nid, spec in NOTES.items():
        base = {n: words(t) for n, t in texts[spec[2]].items()}
        for n, t in texts[nid].items():
            w = words(t)
            if len(w) < 6:
                continue
            best = max(base, key=lambda k: (round(len(w & base[k]) / max(1, len(w | base[k])), 3), k))
            if len(w & base[best]) / max(1, len(w | base[best])) >= 0.5:
                man["map"].setdefault(f"{spec[2]}:{best}", []).append(f"{nid}:{n}")
    (OUT / "text.bin").write_bytes(seal(key, json.dumps(texts, ensure_ascii=False).encode()))
    for sid, (fn, name) in SCRIPTS.items():
        src = "".join(p.get_text() for p in pymupdf.open(SRC / fn))
        try:
            compile(src, name, "exec")
        except SyntaxError as e:
            print("Syntax", name, e)
        (OUT / f"{sid}.bin").write_bytes(seal(key, src.encode()))
        man["scripts"][sid] = name
    (OUT / "manifest.json").write_text(json.dumps(man, ensure_ascii=False, indent=1))
    if "--meta" not in sys.argv:
        with ProcessPoolExecutor(6) as ex:
            print("MB", round(sum(ex.map(render, jobs)) / 1e6, 1))


main()
