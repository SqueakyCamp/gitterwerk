"use strict";
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const S = Object.assign({ lvl: 1, done: {}, mc: {}, oral: {}, key: null, theme: null }, (() => { try { return JSON.parse(localStorage.gitterwerk || "{}"); } catch { return {}; } })());
const save = () => { try { localStorage.gitterwerk = JSON.stringify(S); } catch { } };
const LV = [["Idee", "Alltagsbild, ohne Formeln"], ["Prüfung", "das solltest du erklären können"], ["Tiefe", "Herleitungen und Feinheiten"]];
const SEC = Object.fromEntries(CH.flatMap(c => c.sections.map(s => [s.id, Object.assign(s, { ch: c })]))), ORDER = Object.keys(SEC);
const EXTRA = { a: [23, 29, 38, 46, 47, 48, 54, 58, 59, 60], b: [5, 13, 16, 19, 20, 22, 23, 24, 25, 26] }; // Zusatzfolien, kein Prüfungsstoff
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const pf = s => s.replace(/_(\{([^}]+)\}|[A-Za-z0-9])/g, (_, a, b) => `<sub>${b || a}</sub>`).replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>");
const tex = (t, d) => katex.renderToString(t, { displayMode: d, throwOnError: false, strict: false });
const range = r => { const [d, p] = r.split(":"), [a, b] = p.split("-").map(Number); return [d, a, b || a]; };
function chip(r) {
  const [d, a, b] = range(r), note = /^n/.test(d), date = note && (d === "nkz" ? "Kristallzucht" : `${+d.slice(1, 3)}.${+d.slice(3)}.`), ex = EXTRA[d] && EXTRA[d].includes(a);
  const n = { z: "Einführung ", g: "Herleitung " }[d] ?? "Folie ";
  return `<button class="chip${note ? " note" : ""}" data-slide="${d}:${a}" title="${note ? "Vorlesungsnotiz öffnen" : "Folie öffnen"}">${note ? `✎ Notiz ${date} S. ${a}` : `${n}${a}${b > a ? "–" + b : ""}`}${ex ? " <i>Zusatz</i>" : ""}</button>`;
}
function md(src) {
  const st = [], keep = h => `\u0001${st.push(h) - 1}\u0001`;
  let t = src.replace(/~~(.+?)~~/g, (_, c) => keep(`<code>${esc(c)}</code>`)).replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => `\n\n${keep(`<div class="eq">${tex(m, true)}</div>`)}\n\n`).replace(/\$([^$]+?)\$/g, (_, m) => keep(tex(m, false))).replace(/\[\[([^\]]+)\]\]/g, (_, r) => keep(r.split(",").map(x => chip(x.trim())).join(" ")));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  t = t.split(/\n\s*\n/).map(b => {
    b = b.trim(); if (!b) return ""; if (/^\u0001\d+\u0001$/.test(b) && st[+b.slice(1, -1)].startsWith("<div")) return b;
    if (b.startsWith("!> ")) return `<div class="warn">${inl(b.slice(3))}</div>`; if (b.startsWith("> ")) return `<div class="merk">${inl(b.slice(2).replace(/\n> ?/g, " "))}</div>`;
    const L = b.split("\n"); if (L.every(l => l.startsWith("- "))) return `<ul>${L.map(l => `<li>${inl(l.slice(2))}</li>`).join("")}</ul>`; if (L.every(l => /^\d+\. /.test(l))) return `<ol>${L.map(l => `<li>${inl(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
    return `<p>${inl(b)}</p>`;
  }).join("\n");
  return t.replace(/\u0001(\d+)\u0001/g, (_, i) => st[i]);
}

// ---------- Folien: Entschlüsselung (AES-GCM, Schlüssel aus dem Code) ----------
let M = null, KEY = null, TEXT = null; const imgs = new Map();
const b64 = { to: b => btoa(String.fromCharCode(...new Uint8Array(b))), from: s => Uint8Array.from(atob(s), c => c.charCodeAt(0)) };
async function manifest() { if (!M) { const m = await (await fetch("slides/manifest.json")).json(); m.salt = (await (await fetch("slides/salt.txt")).text()).trim(); M = m; } return M; }
async function openBin(u, k = KEY) { const r = await fetch("slides/" + u); if (!r.ok) throw Error("fetch"); const b = await r.arrayBuffer(); return crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, k, b.slice(12)); }
const importKey = b => crypto.subtle.importKey("raw", b, "AES-GCM", false, ["decrypt"]);
async function unlock(pass) {
  await manifest(); const raw = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass.trim()), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", iterations: M.iters, salt: Uint8Array.from(M.salt.match(/../g), x => parseInt(x, 16)) }, raw, 256), k = await importKey(bits);
  await openBin("check.bin", k); KEY = k; S.key = b64.to(bits); save();
}
const text = async () => TEXT ??= JSON.parse(new TextDecoder().decode(await openBin("text.bin")));
function img(d, n) { const k = d + n; if (!imgs.has(k)) { const p = openBin(`${d}/${String(n).padStart(3, "0")}.bin`).then(b => URL.createObjectURL(new Blob([b], { type: "image/webp" }))); p.catch(() => imgs.delete(k)); imgs.set(k, p); if (imgs.size > 60) { const [o, v] = imgs.entries().next().value; imgs.delete(o); v.then(URL.revokeObjectURL, () => { }); } } return imgs.get(k); }
const lockHTML = () => `<div class="lock"><h3>Folien freischalten</h3><p>Die Originalfolien sind urheberrechtlich geschützt und deshalb verschlüsselt. Mit dem Code (oder dem Link, der ihn enthält) öffnen sie sich auf diesem Gerät dauerhaft.</p><form data-unlock><input name="pw" aria-label="Code" placeholder="Code" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="btn">Freischalten</button></form><p class="msg" role="status"></p></div>`;
document.addEventListener("submit", async e => {
  const f = e.target.closest("[data-unlock]"); if (!f) return; e.preventDefault(); const m = $(".msg", f.parentElement); m.textContent = "Wird geprüft …";
  try { await unlock(f.pw.value); side(); if (V) show(); if (/^#\/(folien|skripte)/.test(location.hash)) route(); } catch { m.textContent = window.isSecureContext ? "Dieser Code passt nicht. Achte auf Groß- und Kleinschreibung." : "Freischalten funktioniert nur über https."; }
});

// ---------- Folienansicht ----------
let V = null, backTo = null;
const docOf = d => M.docs[d] || M.notes[d];
async function openSlide(ref, btn) { const [d, n] = ref.split(":"); backTo = btn || backTo; V = { d, n: +n, alt: null, i: 0 }; document.body.classList.add("split"); $("#viewer").hidden = false; await manifest(); show(); }
function closeV() { V = null; $("#viewer").hidden = true; document.body.classList.remove("split"); if (backTo?.isConnected) backTo.focus({ preventScroll: true }); backTo = null; }
async function show() {
  const el = $("#viewer"), { d, n } = V, doc = docOf(d), note = !!M.notes[d], N = note ? [] : M.map[`${d}:${n}`] || [], ex = EXTRA[d]?.includes(n), cur = V.alt ? V.alt.split(":") : [d, n];
  el.innerHTML = `<div class="v-head"><div><b>${doc.name}</b><span>${note ? "Seite" : "Folie"} ${n} von ${doc.pages}${ex ? " · Zusatz, kein Prüfungsstoff" : ""}</span></div><button class="ic" data-v="x" aria-label="Folienansicht schließen">✕</button></div>
  <div class="v-img">${KEY ? '<p class="load">Folie wird geladen …</p>' : lockHTML()}</div>
  ${KEY ? `<div class="v-bar"><button class="btn sm" data-v="-" ${n < 2 ? "disabled" : ""} aria-label="Vorige Folie">←</button><button class="btn sm" data-v="+" ${n >= doc.pages ? "disabled" : ""} aria-label="Nächste Folie">→</button>
  ${N.length ? `<span class="seg"><button data-v="c" aria-pressed="${!V.alt}">Original</button>${N.map(r => `<button data-alt="${r}" aria-pressed="${V.alt === r}">✎ ${M.notes[r.split(":")[0]].name.replace("Notizen ", "")}</button>`).join("")}</span>` : ""}<button class="btn sm" data-v="z">Vergrößern</button></div>
  ${sectionsFor(d, n)}` : ""}`;
  if (!KEY) return; const tag = d + n + V.alt;
  try { const u = await img(cur[0], +cur[1]); if (!V || V.d + V.n + V.alt !== tag) return; $(".v-img", el).innerHTML = `<img src="${u}" alt="${doc.name}, ${note ? "Seite" : "Folie"} ${n}">`; if (n < doc.pages) img(d, n + 1); } catch { if (V) $(".v-img", el).innerHTML = "<p class='load'>Diese Folie konnte nicht geladen werden. Prüfe die Internetverbindung.</p>"; }
}
function sectionsFor(d, n) { const s = Object.values(SEC).filter(s => s.slides.split(",").some(r => { const [a, b, c] = range(r); return a === d && n >= b && n <= c; })); return s.length ? `<p class="v-sec">Erklärt in: ${s.map(x => `<a href="#/s/${x.id}">${x.id} ${x.t}</a>`).join(", ")}</p>` : ""; }
$("#viewer").addEventListener("click", e => {
  const b = e.target.closest("[data-v],[data-alt]"); if (e.target.matches(".v-img img")) return zoom(e.target.src); if (!b) return; const a = b.dataset.v;
  if (b.dataset.alt) V.alt = b.dataset.alt; else if (a === "x") return closeV(); else if (a === "c") V.alt = null; else if (a === "z") { const i = $(".v-img img"); return i && zoom(i.src); } else { V.n += a === "+" ? 1 : -1; V.alt = null; } show();
});
function zoom(src) { const d = document.createElement("dialog"); d.className = "zoom"; d.innerHTML = `<img src="${src}" alt="Vergrößerte Folie"><button class="btn" autofocus>Schließen</button>`; d.onclick = () => d.close(); d.onclose = () => d.remove(); document.body.append(d); d.showModal(); }
document.addEventListener("keydown", e => { if (!V || $("dialog[open]") || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return; if (e.key === "Escape") closeV(); else if (KEY && (e.key === "ArrowLeft" && V.n > 1 || e.key === "ArrowRight" && V.n < docOf(V.d).pages)) { V.n += e.key === "ArrowRight" ? 1 : -1; V.alt = null; show(); } });

// ---------- Navigation ----------
const cnt = c => c.sections.filter(s => S.done[s.id]).length;
function side() {
  const h = location.hash, cur = h.match(/^#\/s\/(.+)/)?.[1], cc = SEC[cur]?.ch.id || +h.match(/^#\/k\/(\d+)/)?.[1];
  $("#side").innerHTML = `<a class="logo" href="#/">Gitterwerk</a><form id="q" role="search"><input type="search" placeholder="Suchen" aria-label="Suchen"></form>
  <ol class="tree">${CH.map(c => `<li class="${c.id === cc ? "open" : ""}"><a href="#/k/${c.id}" ${h === "#/k/" + c.id ? 'aria-current="page"' : ""}><i>${c.id}</i><span>${c.short}</span><small>${cnt(c)}/${c.sections.length}</small></a>${c.id === cc ? `<ol>${c.sections.map(s => `<li><a href="#/s/${s.id}" ${s.id === cur ? 'aria-current="page"' : ""} class="${S.done[s.id] ? "ok" : ""}">${s.t}</a></li>`).join("")}</ol>` : ""}</li>`).join("")}${CH.some(c => c.id === NEXT.id) ? "" : `<li class="next"><a href="#/k/${NEXT.id}"><i>${NEXT.id}</i><span>folgt</span></a></li>`}</ol>
  <div class="tools"><a href="#/faden" ${h === "#/faden" ? 'aria-current="page"' : ""}>Roter Faden</a><a href="#/pruefung" ${h === "#/pruefung" ? 'aria-current="page"' : ""}>Mündliche Prüfung üben</a><a href="#/folien" ${h.startsWith("#/folien") ? 'aria-current="page"' : ""}>Folien${KEY ? "" : " (gesperrt)"}</a><a href="#/skripte" ${h === "#/skripte" ? 'aria-current="page"' : ""}>Python-Skripte</a><button data-theme-btn>Hell / dunkel</button></div>`;
}
const drawer = o => { document.body.classList.toggle("menu", o); $("#menu").setAttribute("aria-expanded", o); };
$("#menu").onclick = () => drawer(!document.body.classList.contains("menu")); $("#scrim").onclick = () => drawer(false);

// ---------- Seiten ----------
const page = {
  "": () => {
    const d = Object.keys(S.done).length, nx = ORDER.find(i => !S.done[i]);
    return [`<section class="hero"><div><h1>Festkörperphysik, vom Gitter bis zum Band</h1><p>Die sieben Vorlesungskapitel zum Verstehen. Jedes Thema gibt es als Idee, auf Prüfungsniveau und in der Tiefe, mit Verweis auf die passende Folie.</p><div class="row"><a class="btn main" href="#/s/${nx || "1.1"}">${d ? (nx ? `Weiter mit ${nx}` : "Von vorne wiederholen") : "Mit Kapitel 1 beginnen"}</a><a class="btn" href="#/pruefung">Prüfung üben</a></div></div><div data-w="hero"></div></section>
    <h2>Die Kapitel</h2><ol class="chs">${CH.map(c => `<li><a href="#/k/${c.id}"><i>${c.id}</i><div><b>${c.title}</b><p>${c.sections.map(s => s.t).join(" · ")}</p></div><meter min="0" max="${c.sections.length}" value="${cnt(c)}" aria-label="${cnt(c)} von ${c.sections.length} verstanden">${cnt(c)}</meter></a></li>`).join("")}${CH.some(c => c.id === NEXT.id) ? "" : `<li class="next"><a href="#/k/${NEXT.id}"><i>${NEXT.id}</i><div><b>${NEXT.title}</b><p>${NEXT.text}</p></div></a></li>`}</ol>
    <section class="exam"><h2>Worauf es in der Prüfung ankommt</h2><div class="prose">${md(String.raw`Mündlich, bei beiden Vortragenden. Gefragt wird aus **2–3 Themenblöcken**, auf Basis der Folien. Gezählt wird, ob du **Zusammenhänge** erklären kannst. Mathematisch reichen die Grundlagen.

- Als Einstieg empfehlen die Vortragenden die **Zusammenfassungen der Kapitel** [[z:2]].
- Unbedingt können: die **Schrödingergleichung** (→ Abschnitt 4.1) und die Anwendung der **Fermi-Dirac-Statistik** (→ Abschnitt 5.6) [[z:5]].
- Folien mit der Markierung „Zusatz“ sind kein Prüfungsstoff.`)}</div><div class="row"><a class="btn" href="#/s/4.1">4.1 Schrödingergleichung</a><a class="btn" href="#/s/5.6">5.6 Fermi-Dirac</a><a class="btn" href="#/faden">Roter Faden durch alle Kapitel</a></div></section>`, "Gitterwerk · Festkörperphysik verstehen"];
  },
  k: id => {
    const c = CH.find(c => c.id == id); if (!c) return [`<h1>${NEXT.title}</h1><p class="lead">${NEXT.text}</p><p>Halbleiter kannst du dir vorab in der <a href="#/s/7.8">Vorschau in Kapitel 7</a> ansehen.</p>`, NEXT.title];
    return [`<p class="crumb">Kapitel ${c.id}</p><h1>${c.title}</h1><p class="lead">${c.intro}</p>
    <ol class="secs">${c.sections.map(s => `<li class="${S.done[s.id] ? "ok" : ""}"><a href="#/s/${s.id}"><i>${s.id}</i><div><b>${s.t}</b>${s.preview ? ' <em class="tag">Vorschau</em>' : ""}<p>${pf(s.k)}</p></div></a></li>`).join("")}</ol>
    <section><h2>Das Wichtigste in Kürze</h2><ul class="sum prose">${c.summary.map(x => `<li>${md(x).replace(/^<p>|<\/p>$/g, "")}</li>`).join("")}</ul></section>
    <section id="mc"><h2>Verständnis prüfen</h2>${c.mc.map((q, i) => `<fieldset class="q" data-mc="${c.id}.${i}"><legend>${pf(esc(q.q))}</legend>${q.o.map((o, j) => [Math.random(), `<button data-o="${j}">${pf(esc(o))}</button>`]).sort((x, y) => x[0] - y[0]).map(x => x[1]).join("")}<p class="ex" role="status"></p></fieldset>`).join("")}</section>
    <section><h2>Typische mündliche Fragen</h2>${c.oral.map(o => `<details class="oral"><summary>${pf(esc(o.q))}</summary><p>In der Antwort sollte vorkommen:</p><ul>${o.p.map(p => `<li>${pf(esc(p))}</li>`).join("")}</ul><p>Mögliche Nachfragen:</p><ul>${o.f.map(p => `<li>${pf(esc(p))}</li>`).join("")}</ul></details>`).join("")}<p><a class="btn" href="#/pruefung">Prüfungssituation üben</a></p></section>`, `${c.id} ${c.short}`];
  },
  s: id => {
    const s = SEC[id]; if (!s) return page[""](); const i = ORDER.indexOf(id), p = SEC[ORDER[i - 1]], n = SEC[ORDER[i + 1]];
    return [`<p class="crumb"><a href="#/k/${s.ch.id}">Kapitel ${s.ch.id} · ${s.ch.short}</a></p><h1><i>${s.id}</i> ${s.t}</h1><p class="kern">${pf(s.k)}</p><p class="srcs">Zum Nachlesen: ${s.slides.split(",").map(chip).join(" ")}</p>
    <div class="lv" role="tablist" aria-label="Tiefe der Erklärung">${LV.map(([a, b], j) => `<button role="tab" id="t${j}" aria-controls="lvl" aria-selected="${j === S.lvl}" tabindex="${j === S.lvl ? 0 : -1}" data-l="${j}"><b>${a}</b><small>${b}</small></button>`).join("")}</div>
    <div class="prose" id="lvl" role="tabpanel" aria-labelledby="t${S.lvl}">${md(s.L[S.lvl])}</div>
    ${(s.w || []).map(w => `<div data-w="${w}"></div>`).join("")}
    ${(s.scripts || []).length ? `<p class="scr">Das Original dazu: ${s.scripts.map(x => `<a href="#/skripte/${x}">${SCRIPTS.find(y => y.id === x).t} (Python)</a>`).join(", ")}</p>` : ""}
    ${s.z ? `<section class="links"><h2>Hängt zusammen mit</h2><ul>${s.z.map(([r, t]) => `<li><a href="#/s/${r}"><i>${r}</i> ${SEC[r].t}</a><span>${pf(t)}</span></li>`).join("")}</ul></section>` : ""}
    <div class="fin"><button class="btn main" data-done="${id}" aria-pressed="${!!S.done[id]}">${S.done[id] ? "✓ Verstanden" : "Als verstanden markieren"}</button></div>
    <nav class="pn" aria-label="Abschnitte">${p ? `<a href="#/s/${p.id}"><small>Zurück</small>${p.id} ${p.t}</a>` : "<span></span>"}${n ? `<a href="#/s/${n.id}"><small>Weiter</small>${n.id} ${n.t}</a>` : `<a href="#/pruefung"><small>Weiter</small>Mündliche Prüfung üben</a>`}</nav>`, `${s.id} ${s.t}`];
  },
  faden: () => [`<h1>Roter Faden</h1><p class="lead">Sieben Ideen kehren in fast jedem Kapitel wieder. Wer sie erkennt, muss weniger auswendig lernen und kann in der Prüfung von einem Thema zum nächsten überleiten.</p>
    <div class="threads">${THREADS.map(t => `<section><h2>${t.t}</h2><p>${t.d}</p><ol>${Object.entries(t.n).map(([c, [r, x]]) => `<li><a href="#/s/${r}"><i>${c}</i><span>${pf(x)}</span></a></li>`).join("")}</ol></section>`).join("")}</div>`, "Roter Faden"],
  pruefung: () => [`<h1>Mündliche Prüfung üben</h1><p class="lead">Wie in echt: Fragen aus 2–3 Kapiteln, mit Nachfragen. Antworte <b>laut</b>, am besten mit Papier für Skizzen. Danach vergleichst du mit dem, was vorkommen sollte.</p>
    <form id="ex"><fieldset><legend>Aus welchen Kapiteln?</legend>${CH.map(c => `<label class="c-check"><input type="checkbox" name="c" value="${c.id}" checked><span>${c.id} ${c.short}</span></label>`).join("")}</fieldset><label class="c-sel"><span>Themenblöcke</span><select name="n"><option>2</option><option selected>3</option></select></label><button class="btn main">Prüfung starten</button></form><div id="exo"></div>`, "Mündliche Prüfung üben"],
  folien: d => { manifest().then(() => { const el = $("#fo"); if (!el) return; el.innerHTML = KEY ? `<form id="fs" role="search"><input type="search" placeholder="In allen Folien und Notizen suchen" aria-label="In Folien suchen"></form><div id="fr"></div>${Object.entries(M.docs).map(([k, v]) => `<details ${k === d ? "open" : ""}><summary><b>${v.name}</b> <span>${v.pages} Folien</span></summary><div class="grid">${Array.from({ length: v.pages }, (_, i) => `<button data-slide="${k}:${i + 1}" class="${EXTRA[k]?.includes(i + 1) ? "ex" : ""}${M.map[`${k}:${i + 1}`] ? " nt" : ""}">${i + 1}</button>`).join("")}</div></details>`).join("")}<h2>Folien mit Vorlesungsnotizen</h2>${Object.entries(M.notes).map(([k, v]) => `<details><summary><b>${v.name}</b> <span>${v.pages} Seiten</span></summary><div class="grid">${Array.from({ length: v.pages }, (_, i) => `<button data-slide="${k}:${i + 1}">${i + 1}</button>`).join("")}</div></details>`).join("")}<p class="mut">Punkt: Es gibt eine Fassung mit Notizen. Blass: Zusatzfolie, kein Prüfungsstoff.</p>` : lockHTML(); }); return [`<h1>Folien und Notizen</h1><div id="fo"></div>`, "Folien"]; },
  skripte: id => { setTimeout(async () => { if (KEY) for (const s of SCRIPTS) { const p = $(`[data-src="${s.id}"]`); if (p) { p.textContent = new TextDecoder().decode(await openBin(s.id + ".bin")); } } if (id) $("#sc-" + id)?.scrollIntoView(); }); return [`<h1>Die Python-Skripte der Vorlesung</h1><p class="lead">Drei Programme, dieselbe Physik wie in den Widgets. Hier siehst du, welcher Teil des Codes welchem Gedanken entspricht. Zum Ausprobieren brauchst du kein Python: Das Widget rechnet dasselbe.</p>
    ${SCRIPTS.map(s => `<section class="script" id="sc-${s.id}"><h2>${s.t}</h2><p>${s.d}</p><ol class="steps prose">${s.steps.map(([a, b]) => `<li><b>${a}</b>${md(b)}</li>`).join("")}</ol><p class="merk"><b>Zum Nachdenken:</b> ${s.ask}</p><div class="row"><a class="btn" href="#/s/${s.s}">Zum Widget in ${s.s}</a>${KEY ? `<button class="btn" data-dl="${s.id}">Skript herunterladen</button>` : ""}</div>${KEY ? `<details><summary>Quelltext ansehen</summary><pre data-src="${s.id}">Wird geladen …</pre></details>` : ""}</section>`).join("")}${KEY ? "" : lockHTML()}`, "Python-Skripte"]; },
  suche: q => { q = decodeURIComponent(q || ""); setTimeout(() => find(q)); return [`<h1>Suche: ${esc(q)}</h1><div id="sr"></div><div id="fr"></div>`, "Suche"]; },
};
const strip = s => s.replace(/\[\[.*?\]\]/g, "").replace(/!> |[*$>]/g, "");
const snip = (t, q) => { const i = t.toLowerCase().indexOf(q), a = Math.max(0, i - 60), p = t.slice(a, i + q.length + 90); return (a ? "…" : "") + esc(p).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "<mark>$&</mark>") + "…"; };
function find(q) {
  q = q.toLowerCase().trim(); if (!q) return; const r = [];
  for (const s of Object.values(SEC)) { const l = s.L.map(strip), i = [1, 0, 2].find(i => l[i].toLowerCase().includes(q)); if ((s.t + " " + s.k).toLowerCase().includes(q)) r.unshift([s, `${pf(s.k)}`]); else if (i != null) r.push([s, snip(l[i], q) + ` <em>(${LV[i][0]})</em>`]); }
  $("#sr").innerHTML = r.length ? `<ol class="secs">${r.map(([s, t]) => `<li><a href="#/s/${s.id}"><i>${s.id}</i><div><b>${s.t}</b><p>${t}</p></div></a></li>`).join("")}</ol>` : `<p>In den Erklärungen kommt „${esc(q)}“ nicht vor.</p>`; findSlides(q);
}
async function findSlides(q) { if (!KEY || q.length < 2) return; q = q.toLowerCase().trim(); await manifest(); const T = await text(), r = []; for (const [d, p] of Object.entries(T)) if (M.docs[d]) for (const [n, t] of Object.entries(p)) if (t.toLowerCase().includes(q)) r.push([d, n, snip(t.replace(/\s+/g, " "), q)]); const el = $("#fr"); if (el) el.innerHTML = `<h2>Auf ${r.length} Folie${r.length === 1 ? "" : "n"} gefunden</h2><ul class="hits">${r.slice(0, 60).map(([d, n, t]) => `<li><button class="chip" data-slide="${d}:${n}">${M.docs[d].name}, ${n}</button> <span>${t}</span></li>`).join("")}</ul>`; }

// ---------- Prüfungssimulation ----------
let EX = null; const pick = a => a[Math.floor(Math.random() * a.length)];
function exam() {
  const o = $("#exo"); if (EX.i >= EX.q.length) { const g = EX.r.filter(r => r[1] === 2).length; o.innerHTML = `<section class="card"><h2>Geschafft</h2><p>${g} von ${EX.r.length} Themenblöcken sicher beantwortet.</p><ul>${EX.r.map(([c, r]) => `<li>${["Wiederholen", "Lücken schließen", "Sitzt"][r]}: <a href="#/k/${c.id}">Kapitel ${c.id} ${c.short}</a></li>`).join("")}</ul><button class="btn main" data-ex="again">Neue Prüfung</button></section>`; return; }
  const { c, o: q } = EX.q[EX.i], st = EX.st;
  o.innerHTML = `<section class="card"><p class="crumb">Themenblock ${EX.i + 1} von ${EX.q.length} · ${c.short}</p><h2>${pf(esc(q.q))}</h2>${st > 0 ? `<p>Das sollte vorgekommen sein. Hake ab, was du gesagt hast:</p>${q.p.map(p => `<label class="c-check"><input type="checkbox"><span>${pf(esc(p))}</span></label>`).join("")}` : '<p class="mut">Nimm dir 2–3 Minuten. Beginne mit einem Überblick und zeichne eine Skizze.</p>'}${q.f.slice(0, Math.max(0, st - 1)).map((f, i) => `<p class="nach"><b>Nachfrage ${i + 1}:</b> ${pf(esc(f))}</p>`).join("")}<div class="row">${st === 0 ? '<button class="btn main" data-ex="n">Erwartete Punkte zeigen</button>' : st <= q.f.length ? '<button class="btn main" data-ex="n">Nachfrage stellen</button>' : `<span>Wie ist es gelaufen?</span><button class="btn" data-ex="r0">Kaum gewusst</button><button class="btn" data-ex="r1">Mit Lücken</button><button class="btn" data-ex="r2">Sicher</button>`}<a class="btn" href="#/k/${c.id}">Kapitel nachlesen</a></div></section>`;
}

// ---------- Ereignisse ----------
document.addEventListener("click", async e => {
  const t = e.target.closest("button,a"); if (!t) return; const d = t.dataset;
  if (d.slide) openSlide(d.slide, t);
  else if ("themeBtn" in d) { const dark = S.theme ? S.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; S.theme = dark ? "light" : "dark"; document.documentElement.dataset.theme = S.theme; save(); document.dispatchEvent(new Event("theme")); }
  else if (d.l) { const y = $(".lv").getBoundingClientRect().top; setLevel(+d.l); scrollBy(0, $(".lv").getBoundingClientRect().top - y); }
  else if (d.done) { if (S.done[d.done]) delete S.done[d.done]; else S.done[d.done] = 1; save(); side(); t.setAttribute("aria-pressed", !!S.done[d.done]); t.textContent = S.done[d.done] ? "✓ Verstanden" : "Als verstanden markieren"; }
  else if (d.o) { const f = t.closest("[data-mc]"), [c, i] = f.dataset.mc.split("."), q = CH.find(x => x.id == c).mc[i], ok = +d.o === q.c; $$("button", f).forEach(b => { b.disabled = true; b.className = +b.dataset.o === q.c ? "right" : b === t ? "wrong" : ""; }); $(".ex", f).innerHTML = `<b>${ok ? "Richtig." : "Nicht ganz."}</b> ${pf(esc(q.e))}`; S.mc[f.dataset.mc] = ok ? 1 : 0; save(); }
  else if (d.ex) { if (d.ex === "again") { EX = null; $("#exo").innerHTML = ""; $("#ex").hidden = false; return; } if (d.ex === "n") EX.st++; else { const q = EX.q[EX.i]; EX.r.push([q.c, +d.ex[1]]); S.oral[q.o.q] = +d.ex[1]; save(); EX.i++; EX.st = 0; } const chk = $$("#exo input").map(i => i.checked); exam(); if (EX.st > 1) $$("#exo input").forEach((i, j) => i.checked = chk[j]); }
  else if (d.dl) { const b = await openBin(d.dl + ".bin"), a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([b], { type: "text/x-python" })); a.download = (await manifest()).scripts[d.dl]; a.click(); }
});
function setLevel(l) { S.lvl = l; save(); const s = SEC[location.hash.split("/")[2]]; $$(".lv button").forEach((b, j) => { b.setAttribute("aria-selected", j === l); b.tabIndex = j === l ? 0 : -1; }); $("#lvl").innerHTML = md(s.L[l]); $("#lvl").setAttribute("aria-labelledby", "t" + l); }
document.addEventListener("keydown", e => { if (e.target.matches?.(".lv button") && /Arrow(Left|Right)/.test(e.key)) { e.stopPropagation(); setLevel((S.lvl + (e.key === "ArrowRight" ? 1 : 2)) % 3); $("#t" + S.lvl).focus(); } if (e.key === "Escape") drawer(false); });
document.addEventListener("submit", e => {
  const f = e.target; if (f.id === "q") { e.preventDefault(); location.hash = "#/suche/" + encodeURIComponent($("input", f).value); } if (f.id === "fs") { e.preventDefault(); findSlides($("input", f).value); }
  if (f.id === "ex") { e.preventDefault(); const cs = $$("input:checked", f).map(i => CH.find(c => c.id == i.value)); if (!cs.length) { $("#exo").innerHTML = "<p>Wähle mindestens ein Kapitel aus.</p>"; return; } const q = []; while (cs.length && q.length < +f.n.value) { const c = cs.splice(Math.floor(Math.random() * cs.length), 1)[0], w = c.oral.filter(o => S.oral[o.q] !== 2); q.push({ c, o: pick(w.length ? w : c.oral) }); } EX = { q: q.sort((a, b) => a.c.id - b.c.id), i: 0, st: 0, r: [] }; f.hidden = true; exam(); $("#exo").scrollIntoView({ block: "nearest" }); }
});
let first = true;
async function route() {
  const m = location.hash.match(/^#key=(.+)/); if (m) { history.replaceState(null, "", "#/"); try { await unlock(decodeURIComponent(m[1])); } catch { } }
  if (location.hash === "#main") return; const [, p = "", a] = location.hash.split("/"), [h, t] = (page[p] || page[""])(a);
  $("#main").innerHTML = h; document.title = p ? t + " · Gitterwerk" : t; side(); drawer(false); $$("[data-w]").forEach(e => mount(e, e.dataset.w)); if (p === "pruefung" && EX && EX.i < EX.q.length) { $("#ex").hidden = true; exam(); }
  if (!first) { scrollTo(0, 0); $("#main").focus({ preventScroll: true }); } first = false;
}
W.hero = {
  t: "Direktes und reziprokes Gitter: ziehen", h: .62, hn: .62, drag(s, dx, dy) { s.a = Math.max(.75, Math.min(1.9, s.a + dx * .006)); s.g = Math.max(55, Math.min(125, s.g + dy * .3)); },
  draw(g, w, h, s, C) {
    s.a ??= 1.25; s.g ??= 68; const G = s.g * Math.PI / 180, a = [s.a, 0], b = [Math.cos(G), Math.sin(G)], V = a[0] * b[1], A = [b[1] / V, -b[0] / V], B = [0, a[0] / V], u = h / 5.2, v = h / 5;
    g.fillStyle = C.ink; g.fillRect(w / 2, 0, w / 2, h);
    for (const [i, e, f, U] of [[0, a, b, u], [1, A, B, v]]) { g.save(); g.beginPath(); g.rect(i * w / 2, 0, w / 2, h); g.clip(); for (let x = -14; x <= 14; x++) for (let y = -9; y <= 9; y++) { const X = x * e[0] + y * f[0], Y = x * e[1] + y * f[1], px = w * (.25 + i / 2) + X * U, py = h / 2 - Y * U; if (px < i * w / 2 - 9 || px > (i + 1) * w / 2 + 9) continue; if (i) { const I = Math.exp(-(X * X + Y * Y) / 5); g.globalAlpha = .15 + .85 * I; dot(g, px, py, 2 + 5 * I, C.bg); g.globalAlpha = 1; } else { if (y < 9) { const q = [px + f[0] * U, py - f[1] * U]; ln(g, px, py, ...q, C.line); } ln(g, px, py, px + e[0] * U, py - e[1] * U, C.line); dot(g, px, py, 5.5, C.a); } } g.restore(); }
    txt(g, "Kristall", 12, h - 12, C.mut); txt(g, "Beugungsbild", w - 12, h - 12, C.bg, "right"); return "Zieh am Bild: Wird das Gitter breiter, rückt das Beugungsbild zusammen.";
  }
};
addEventListener("hashchange", route);
(async () => { if (S.key && window.isSecureContext) try { KEY = await importKey(b64.from(S.key)); } catch { S.key = null; } await route(); if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js"); })();
