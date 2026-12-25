# Gitterwerk
Lernwebsite für die mündliche Prüfung zur VO Festkörperphysik. Statisch, Vanilla JS, kein Build. Live: https://squeakycamp.github.io/gitterwerk/ (GitHub Action deployt `site/` bei Push auf main).

## Regeln
- `source/` (Originalunterlagen) und `.slide-passphrase` kommen **nie** ins Git. Folien, Notizen, Folientexte und die Python-Skripte der Vorlesung liegen nur AES-GCM-verschlüsselt in `site/slides/`. Keine Personennamen auf der Seite.
- Freischalten: Code eingeben oder Link `…/#key=<Inhalt von .slide-passphrase>`.
- Schwerpunkt: Zusammenhänge, einfache Mathematik. Drei Stufen je Abschnitt: Idee (ohne Formeln), Prüfung, Tiefe. Stoff ohne Folie kennzeichnen. Fehler in Folien als `!> `-Hinweis.

## Dateien
- `site/c1.js`…`c7.js`: Inhalt je Kapitel `{id,title,short,intro,sections:[{id,t,slides,k,L:[3 Stufen],w:[Widgets],scripts,z:[[Abschnitt,Text]]}],summary,oral:[{q,f,p}],mc:[{q,o,c,e}]}`
- Markup: `$…$`, `$$…$$`, `**fett**`, `*kursiv*`, `- ` und `1. ` Listen (mit Leerzeile davor), `> ` Merksatz, `!> ` Hinweis, `[[a:13-15]]` Folienverweis, `~~code~~`
- `site/widgets.js`: `W.name = {t,d,c:[Regler],draw(g,w,h,s,C)}`; `site/phys.js`: Physik-Kern (Einheiten im Kopf der Datei)
- `site/data.js`: Roter Faden, Skript-Erklärungen, Platzhalter für das nächste Kapitel; `site/app.js`: Seiten, Folienansicht, Prüfung
- Folien-Kürzel: z Einführung, a Kap. 1, b Kap. 2, c Kristallzüchtung + Schrödinger/Bindungen, d Metalle 1, e Metalle 2, f Dynamik, g Fundamentalgleichung; Notizen n+TTMM

## Kapitel 8 ergänzen
1. PDFs nach `source/`, in `tools/build_slides.py` bei den Dokumenten eintragen, dann `python3 -W ignore tools/build_slides.py` (gleicher Code bleibt gültig).
2. `site/c8.js` nach dem Muster von `c7.js` schreiben, in `index.html` einbinden. Der Platzhalter verschwindet automatisch.
3. `THREADS` in `data.js` ergänzen; bei Halbleiterfolien Abschnitt 7.8 („Vorschau“) überarbeiten.
4. In `sw.js` die Version `V` erhöhen. Werden bestehende Folien neu gerendert, auch `D`.

## Tests
`node tools/check.js`, `node tools/test_phys.js` und
`export NODE_PATH=~/.local/share/playwright-mcp/node_modules; for t in desk mob regler folien,fmob,sperre; do node tools/ui_test.js - - $t & done; wait`
