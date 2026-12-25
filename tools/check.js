// Inhaltsprüfung: node tools/check.js – Folienverweise, Formeln, Widgets, Querverweise, Fragen
const fs = require("fs"), path = require("path"), S = path.join(__dirname, "../site/"); global.window = global;
for (const f of fs.readdirSync(S).filter(f => /^c\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))) require(S + f);
const katex = require(S + "vendor/katex/katex.min.js"), PH = require(S + "phys.js"), M = JSON.parse(fs.readFileSync(S + "slides/manifest.json"));
const W = new Function("PH", fs.readFileSync(S + "widgets.js", "utf8") + ";return W")(PH), { T, SC } = new Function(fs.readFileSync(S + "data.js", "utf8") + ";return{T:THREADS,SC:SCRIPTS}")();
let err = 0, n = { ref: 0, tex: 0 }; const bad = (...a) => { err++; console.log("✗", ...a); }, ids = new Set(CH.flatMap(c => c.sections.map(s => s.id)));
const ref = (r, w) => { n.ref++; const m = r.trim().match(/^(\w+):(\d+)(?:-(\d+))?$/); if (!m) return bad(w, "Verweis", r); const d = M.docs[m[1]] || M.notes[m[1]]; if (!d || +(m[3] || m[2]) > d.pages || +m[2] < 1) bad(w, "Folie fehlt", r); };
const text = (t, w) => { for (const m of t.matchAll(/\[\[([^\]]+)\]\]/g)) m[1].split(",").forEach(r => ref(r, w)); const u = t.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, a, b) => { n.tex++; try { katex.renderToString(a || b, { displayMode: !!a, strict: false }); } catch (e) { bad(w, "Formel", (a || b).slice(0, 60), e.message.slice(0, 80)); } return "F"; }); if (u.includes("$")) bad(w, "einzelnes $"); if ((u.match(/\*\*/g) || []).length % 2) bad(w, "offenes **"); if (/\\[a-z]/.test(u)) bad(w, "LaTeX außerhalb $", u.match(/.{20}\\[a-z]+.{10}/)?.[0]); for (const b of u.split(/\n\s*\n/)) { const L = b.trim().split("\n"); if (L.some(l => /^(- |\d+\. )/.test(l)) && !L.every(l => /^(- |\d+\. )/.test(l))) bad(w, "Liste ohne Leerzeile:", L[0].slice(0, 50)); } };
for (const c of CH) {
  c.summary.forEach(t => text(t, "Zsf " + c.id));
  for (const s of c.sections) { if (s.L.length !== 3) bad(s.id, "Stufen"); s.L.forEach((t, i) => text(t, s.id + "/" + i)); s.slides.split(",").forEach(r => ref(r, s.id)); (s.w || []).forEach(w => W[w] || bad(s.id, "Widget", w)); (s.z || []).forEach(([r]) => ids.has(r) || bad(s.id, "Querverweis", r)); (s.scripts || []).forEach(x => M.scripts[x] || bad(s.id, "Skript", x)); }
  for (const q of c.mc) { if (!q.o[q.c]) bad(c.id, "MC-Index", q.q); const L = q.o.map(o => o.length), r = L[q.c]; if (r === Math.max(...L) && r > 1.35 * Math.max(...L.filter((_, i) => i !== q.c))) bad(c.id, "richtige Antwort auffällig lang:", q.q); }
  console.log(`Kapitel ${c.id}: ${c.sections.length} Abschnitte, ${c.mc.length} MC (richtig: ${c.mc.map(q => q.c).join("")}), ${c.oral.length} mündlich`);
}
T.forEach(t => Object.entries(t.n).forEach(([c, [r]]) => (ids.has(r) && r[0] === c) || bad("Faden", t.t, r))); SC.forEach(s => s.steps.forEach(x => text(x[1], "Skript " + s.id)));
const used = new Set(CH.flatMap(c => c.sections.flatMap(s => s.w || []))); Object.keys(W).forEach(w => used.has(w) || bad("Widget unbenutzt", w));
const cov = {}; CH.forEach(c => c.sections.forEach(s => s.slides.split(",").forEach(r => { const [d, p] = r.split(":"), [a, b] = p.split("-").map(Number); for (let i = a; i <= (b || a); i++) (cov[d] ??= new Set()).add(i); }))); for (const d of "abcdef") console.log("nicht zugeordnete Folien", d, Array.from({ length: M.docs[d].pages }, (_, i) => i + 1).filter(i => !cov[d]?.has(i)).join(" "));
console.log(`${n.ref} Folienverweise, ${n.tex} Formeln, ${err} Fehler`); process.exit(err ? 1 : 0);
