// Interaktive Visualisierungen. Jedes Widget: W.name = {t: Titel, d: Beobachtungsauftrag, c: Regler, h: Höhe/Breite, draw(ctx,w,h,s,C) → Ausgabetext}
const W = {};
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const fx = (x, n = 2) => (Math.abs(x) < .5 * 10 ** -n ? 0 : x).toFixed(n).replace(".", ",");
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${fx(x / 10 ** e, n)}·10${String(e).replace(/[-\d]/g, c => ({ "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" })[c])}`; };
const R = (k, l, min, max, step, v, u = "", n) => ({ k, l, min, max, step, v, u, n });
const O = (k, l, o, v) => ({ k, l, o, v: v ?? o[0][0] });
const B = (k, l, v = false) => ({ k, l, b: 1, v });
const A = (l, f) => ({ l, act: f });

function mount(el, name) {
  const w = W[name], s = { t: 0 };
  el.className = "widget"; el.innerHTML = `<div class="w-head"><span class="w-tag">Ausprobieren</span><h4>${w.t}</h4></div>${w.d ? `<p class="w-do">${pf(w.d)}</p>` : ""}<div class="w-stage"><canvas role="img" aria-label="${w.t}"></canvas></div><div class="w-out" aria-live="polite"></div><div class="w-ctl"></div>`;
  const cv = el.querySelector("canvas"), out = el.querySelector(".w-out"), ctl = el.querySelector(".w-ctl"), g = cv.getContext("2d");
  const ft = g.fillText.bind(g); // „v_F“ als v mit tiefgestelltem F zeichnen
  g.fillText = (t, x, y) => { t = String(t); if (!t.includes("_")) return ft(t, x, y); const p = t.split(/_(.)/), f = g.font, sm = f.replace(/([\d.]+)px/, (_, n) => n * .72 + "px"), al = g.textAlign, W0 = p.map((q, i) => { g.font = i % 2 ? sm : f; return g.measureText(q).width; }); let X = x - W0.reduce((a, b) => a + b, 0) * (al === "center" ? .5 : al === "right" ? 1 : 0); g.textAlign = "left"; p.forEach((q, i) => { g.font = i % 2 ? sm : f; ft(q, X, y + (i % 2 ? 3 : 0)); X += W0[i]; }); g.font = f; g.textAlign = al; };
  let need = true, vis = false, last = 0, dead = false, run = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const syncs = [];
  for (const c of w.c || []) {
    const id = `w${name}${c.k || c.l}`.replace(/\W/g, "");
    if (c.act) { const b = document.createElement("button"); b.className = "btn sm"; b.textContent = c.l; b.onclick = () => { c.act(s); syncs.forEach(f => f()); need = true; }; ctl.append(b); continue; }
    s[c.k] = c.v; const lab = document.createElement("label"); lab.className = c.b ? "c-check" : c.o ? "c-sel" : "c-range";
    if (c.b) { lab.innerHTML = `<input type="checkbox" ${c.v ? "checked" : ""}><span>${pf(c.l)}</span>`; const i = lab.firstChild; i.onchange = () => { s[c.k] = i.checked; need = true; }; syncs.push(() => i.checked = s[c.k]); }
    else if (c.o) { lab.innerHTML = `<span>${pf(c.l)}</span><select id="${id}">${c.o.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`; const i = lab.lastChild; i.value = c.v; i.onchange = () => { s[c.k] = i.value; need = true; }; syncs.push(() => i.value = s[c.k]); }
    else {
      const n = c.n ?? (String(c.step).split(".")[1] || "").length; lab.innerHTML = `<span>${pf(c.l)} <b></b></span><input type="range" min="${c.min}" max="${c.max}" step="${c.step}">`;
      const i = lab.lastChild, b = lab.querySelector("b"), show = () => { i.value = s[c.k]; b.textContent = fx(s[c.k], n) + (c.u ? " " + c.u : ""); };
      i.oninput = () => { s[c.k] = +i.value; show(); need = true; }; show(); syncs.push(show);
    }
    ctl.append(lab);
  }
  if (w.anim) { const b = document.createElement("button"); b.className = "btn sm"; const f = () => b.textContent = run ? "❚❚ Pause" : "▶ Start"; b.onclick = () => { run = !run; f(); need = true; }; f(); ctl.append(b); }
  if (w.drag) {
    let p = null; cv.style.cursor = "grab"; cv.style.touchAction = "pan-y";
    cv.onpointerdown = e => { p = [e.offsetX, e.offsetY]; cv.setPointerCapture(e.pointerId); s.moving = true; };
    cv.onpointermove = e => { if (!p) return; w.drag(s, e.offsetX - p[0], e.offsetY - p[1], e.offsetX / cv.clientWidth, e.offsetY / cv.clientHeight); p = [e.offsetX, e.offsetY]; need = true; };
    cv.onpointerup = cv.onpointercancel = () => { p = null; s.moving = false; need = true; };
  }
  const size = () => { const cw = el.querySelector(".w-stage").clientWidth; if (!cw) return; const r = Math.min(2, devicePixelRatio || 1), narrow = cw < 520, h = Math.round(cw * (narrow ? (w.hn || Math.max(w.h || .5, .72)) : (w.h || .5))); cv.style.height = h + "px"; cv.width = cw * r; cv.height = h * r; s.r = r; need = true; };
  const ro = new ResizeObserver(size); ro.observe(el.querySelector(".w-stage"));
  const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) need = true; }, { rootMargin: "100px" }); io.observe(el);
  document.addEventListener("theme", () => need = true);
  const loop = ts => {
    if (dead || !el.isConnected) { ro.disconnect(); io.disconnect(); return; }
    const dt = Math.min(.05, (ts - last) / 1000); last = ts;
    if (vis && w.anim && run) { s.t += dt; s.dt = dt; need = true; } else s.dt = 0;
    if (vis && need && cv.width > 10) {
      need = false; g.setTransform(s.r, 0, 0, s.r, 0, 0); const cw = cv.width / s.r, ch = cv.height / s.r; g.clearRect(0, 0, cw, ch);
      const C = { ink: css("--ink"), mut: css("--mut"), line: css("--line"), bg: css("--card"), a: css("--c1"), b: css("--c2"), c: css("--c3"), d: css("--c4"), sf: css("--soft") };
      g.font = `${cw < 520 ? 11 : 12.5}px Schibsted, sans-serif`; g.lineJoin = "round"; g.textBaseline = "alphabetic"; g.textAlign = "left"; g.lineWidth = 1;
      const o = w.draw(g, cw, ch, s, C); if (o != null && out.dataset.h !== o) { out.innerHTML = pf(o); out.dataset.h = o; }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ---- Zeichenhilfen ----
function plot(g, C, box, xr, yr, o = {}) {
  const [x0, y0, w, h] = box, X = v => x0 + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
  g.save(); g.strokeStyle = C.line; g.fillStyle = C.mut; g.lineWidth = 1;
  for (const t of o.xt || []) { const [v, l] = Array.isArray(t) ? t : [t, String(t).replace(".", ",")]; g.beginPath(); g.moveTo(X(v), y0); g.lineTo(X(v), y0 + h); g.stroke(); g.textAlign = "center"; g.fillText(l, X(v), y0 + h + 15); }
  for (const t of o.yt || []) { const [v, l] = Array.isArray(t) ? t : [t, String(t).replace(".", ",")]; g.beginPath(); g.moveTo(x0, Y(v)); g.lineTo(x0 + w, Y(v)); g.stroke(); g.textAlign = "right"; g.fillText(l, x0 - 5, Y(v) + 4); }
  g.strokeStyle = C.mut; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y0 + h); g.lineTo(x0 + w, y0 + h); g.stroke();
  g.fillStyle = C.ink; if (o.xl) { g.textAlign = "right"; g.fillText(o.xl, x0 + w, y0 + h + (o.xt ? 30 : 16)); } if (o.yl) { g.textAlign = "left"; g.fillText(o.yl, x0 + 4, y0 - 7); }
  g.restore();
  const clip = f => { g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); f(); g.restore(); };
  return {
    X, Y, clip,
    fn(f, col, lw = 2, dash, fill, a = xr[0], b = xr[1]) { clip(() => { const n = Math.max(120, Math.round(w)); g.beginPath(); for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); const yy = Math.max(-1e4, Math.min(1e4, Y(y))); i ? g.lineTo(X(x), yy) : g.moveTo(X(x), yy); } if (fill) { g.save(); g.lineTo(X(b), Y(Math.max(0, yr[0]))); g.lineTo(X(a), Y(Math.max(0, yr[0]))); g.globalAlpha = .18; g.fillStyle = col; g.fill(); g.restore(); g.beginPath(); for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; i ? g.lineTo(X(x), Y(f(x))) : g.moveTo(X(x), Y(f(x))); } } g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); }); },
    pts(p, col, lw = 2, dash) { clip(() => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); }); },
    v(x, col, l, dash = [4, 4]) { g.save(); g.strokeStyle = col; g.setLineDash(dash); g.beginPath(); g.moveTo(X(x), y0); g.lineTo(X(x), y0 + h); g.stroke(); if (l) { g.fillStyle = col; g.fillText(l, X(x) + 4, y0 + 12); } g.restore(); },
    hl(y, col, l, dash = [4, 4]) { g.save(); g.strokeStyle = col; g.setLineDash(dash); g.beginPath(); g.moveTo(x0, Y(y)); g.lineTo(x0 + w, Y(y)); g.stroke(); if (l) { g.fillStyle = col; g.textAlign = "right"; g.fillText(l, x0 + w - 4, Y(y) - 5); } g.restore(); },
    dot(x, y, col, r = 4) { g.beginPath(); g.arc(X(x), Y(y), r, 0, 7); g.fillStyle = col; g.fill(); },
  };
}
const dot = (g, x, y, r, c, st) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); if (st) { g.strokeStyle = st; g.lineWidth = 1; g.stroke(); } };
const ln = (g, x1, y1, x2, y2, c, w = 1, d) => { g.save(); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = c; g.lineWidth = w; g.setLineDash(d || []); g.stroke(); g.restore(); };
const arr = (g, x1, y1, x2, y2, c, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; const q = Math.min(9, L * .5); ln(g, x1, y1, x2 - q * .6 * Math.cos(a), y2 - q * .6 * Math.sin(a), c, w); g.beginPath(); g.moveTo(x2, y2); for (const d of [2.7, -2.7]) g.lineTo(x2 + q * Math.cos(a + d), y2 + q * Math.sin(a + d)); g.fillStyle = c; g.fill(); };
const txt = (g, t, x, y, c, al = "left", f) => { g.save(); g.fillStyle = c; g.textAlign = al; if (f) g.font = f; g.fillText(t, x, y); g.restore(); };
const legend = (g, items, x, y) => { for (const [t, c, d] of items) { ln(g, x, y - 4, x + 18, y - 4, c, 2.5, d); txt(g, t, x + 23, y, css("--ink")); y += 17; } };
const two = (w, h, f = .5) => w < 520 ? [[42, 20, w - 56, h / 2 - 62], [42, h / 2 + 18, w - 56, h / 2 - 62]] : [[44, 24, w * f - 66, h - 66], [w * f + 40, 24, w * (1 - f) - 54, h - 66]];
const rgb = c => { const m = c.match(/^#(..)(..)(..)/); return m ? [1, 2, 3].map(i => parseInt(m[i], 16)) : [128, 128, 128]; };

// ===== Kapitel 1 =====
W.gitter = {
  t: "Direktes und reziprokes Gitter", h: .5, hn: 1.45,
  d: "Vergrößere a oder kippe γ und beobachte, wie das reziproke Gitter gegenläufig reagiert. Wähle dann (hk): Der Vektor r* steht immer senkrecht auf den Netzlinien.",
  c: [R("a", "a", .7, 2, .05, 1.2), R("b", "b", .7, 2, .05, 1), R("ga", "γ", 50, 130, 1, 75, "°"), R("hh", "h", -3, 3, 1, 1), R("kk", "k", -3, 3, 1, 1), A("Graphen (a = b, γ = 60°)", s => { s.a = s.b = 1.2; s.ga = 60; })],
  draw(g, w, h, s, C) {
    const n = w < 520, P = n ? [[0, 0, w, h / 2], [0, h / 2, w, h / 2]] : [[0, 0, w / 2, h], [w / 2, 0, w / 2, h]], G = s.ga * Math.PI / 180, a = [s.a, 0], b = [s.b * Math.cos(G), s.b * Math.sin(G)], V = a[0] * b[1];
    const A1 = [b[1] / V, -b[0] / V], B1 = [0, a[0] / V], u = Math.min(P[0][2], P[0][3]) / 6.2, v = Math.min(P[0][2], P[0][3]) / 5.4, r = [s.hh * A1[0] + s.kk * B1[0], s.hh * A1[1] + s.kk * B1[1]], L = Math.hypot(...r);
    const at = (p, q, U) => [p[0] + p[2] / 2 + q[0] * U, p[1] + p[3] / 2 - q[1] * U];
    P.forEach((p, i) => {
      g.save(); g.beginPath(); g.rect(...p); g.clip(); if (i) { g.fillStyle = C.sf; g.fillRect(...p); }
      if (!i && L) { const e = [r[0] / L, r[1] / L]; for (let m = -30; m <= 30; m++) { const c = at(p, [e[0] * m / L, e[1] * m / L], u); ln(g, c[0] + e[1] * 900, c[1] + e[0] * 900, c[0] - e[1] * 900, c[1] - e[0] * 900, C.c, 1.4); } }
      const [e1, e2, U] = i ? [A1, B1, v] : [a, b, u];
      for (let x = -14; x <= 14; x++) for (let y = -14; y <= 14; y++) { const q = at(p, [x * e1[0] + y * e2[0], x * e1[1] + y * e2[1]], U); if (q[0] < p[0] - 9 || q[0] > p[0] + p[2] + 9 || q[1] < p[1] - 9 || q[1] > p[1] + p[3] + 9) continue; dot(g, q[0], q[1], i ? 4.5 : 5, i ? C.b : C.a); }
      const o = at(p, [0, 0], U), p1 = at(p, e1, U), p2 = at(p, e2, U); arr(g, ...o, ...p1, C.ink); arr(g, ...o, ...p2, C.ink);
      txt(g, i ? "a*" : "a", p1[0] + 6, p1[1] + 14, C.ink); txt(g, i ? "b*" : "b", p2[0] + 6, p2[1] - 6, C.ink);
      if (i && L) { const q = at(p, r, U); arr(g, ...o, ...q, C.c, 3); txt(g, "r*", q[0] + 7, q[1] + 4, C.c); }
      g.fillStyle = C.bg; g.globalAlpha = .85; g.fillRect(p[0] + 6, p[1] + 6, i ? 172 : 128, 20); g.globalAlpha = 1; txt(g, i ? "reziprok = Beugungsbild" : "direktes Gitter", p[0] + 12, p[1] + 20, C.ink); g.restore();
    });
    return L ? `|r*<sub>${s.hh}${s.kk}</sub>| = ${fx(L)} → Netzlinienabstand d = 1/|r*| = <b>${fx(1 / L)}</b> · Zellfläche F = ${fx(V)}, reziprok F* = 1/F = ${fx(1 / V)}` : "h = k = 0 beschreibt keine Netzlinienschar.";
  }
};
W.rotation = {
  t: "Warum keine fünfzählige Achse?", h: .5,
  d: "Drehe den Gittervektor t um +φ und −φ. Die Summe muss wieder ein ganzzahliges Vielfaches von t sein. Für welche n klappt das?",
  c: [R("n", "Zähligkeit n", 2, 9, 1, 5)],
  draw(g, w, h, s, C) {
    const f = 2 * Math.PI / s.n, u = Math.min(w / 5.2, h / 2.5), x = w / 2, y = h / 2, m = 2 * Math.cos(f), ok = Math.abs(m - Math.round(m)) < 1e-9;
    for (let i = -2; i <= 2; i++) { dot(g, x + i * u, y, 6, C.mut); txt(g, `${i}·t`, x + i * u, y + 22, C.mut, "center"); }
    const p = [x + u * Math.cos(f), y - u * Math.sin(f)], q = [x + u * Math.cos(f), y + u * Math.sin(f)], e = [x + m * u, y];
    ln(g, ...p, ...e, C.line, 1.5, [4, 4]); ln(g, ...q, ...e, C.line, 1.5, [4, 4]);
    arr(g, x, y, x + u, y, C.ink, 2.5); arr(g, x, y, ...p, C.a, 2.5); arr(g, x, y, ...q, C.b, 2.5); dot(g, ...e, 9, ok ? C.d : C.c);
    txt(g, "t(+φ)", p[0] + 8, p[1], C.a); txt(g, "t(−φ)", q[0] + 8, q[1] + 6, C.b);
    return `φ = ${fx(360 / s.n, 1)}° → t(+φ) + t(−φ) = 2cos φ · t = <b>${fx(m, 3)} · t</b> — ${ok ? "ganzzahlig, also mit Translation <b>verträglich</b> ✓" : "nicht ganzzahlig: Der Summenpunkt trifft keinen Gitterpunkt ✗"}`;
  }
};
const rot3 = (p, s) => { const [x, y, z] = p, c = Math.cos(s.ry), d = Math.sin(s.ry), e = Math.cos(s.rx), f = Math.sin(s.rx), X = c * x + d * y, Y = -d * x + c * y; return [X, e * z + f * Y, e * Y - f * z]; }; // [rechts, oben, Tiefe]
const drag3 = (s, dx, dy) => { s.ry += dx * .01; s.rx = Math.max(-1.5, Math.min(1.5, s.rx - dy * .01)); };
W.struktur = {
  t: "Kubische Kristallstrukturen und Miller-Ebenen", h: .62, hn: .95, drag: drag3,
  d: "Ziehen dreht den Würfel. Vergleiche bei „Kugeln berühren“ bcc und fcc und blende dann in fcc die (111)-Ebene ein: Das ist die dichtest gepackte Ebene.",
  c: [O("st", "Struktur", Object.entries(PH.STR).map(([k, v]) => [k, v.n]), "fcc"), R("h", "h", -2, 3, 1, 1), R("k", "k", -2, 3, 1, 1), R("l", "l", -2, 3, 1, 1), B("pl", "Ebene (hkl)", true), B("big", "Kugeln berühren")],
  draw(g, w, h, s, C) {
    if (s.ry == null) { s.ry = -.5; s.rx = .3; } const S = PH.STR[s.st], u = Math.min(w, h) * .53, T = p => { const q = rot3(p.map(v => v - .5), s); return [w / 2 + q[0] * u, h / 2 - q[1] * u, q[2]]; };
    const it = [];
    for (const [e, x, y, z] of S.at) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) { const p = [x + i, y + j, z + k]; if (p.every(v => v < 1.001)) { const q = T(p); it.push([q[2], () => { const r = (s.big ? S.r : S.r * .34) * u, gr = g.createRadialGradient(q[0] - r * .3, q[1] - r * .35, r * .1, q[0], q[1], r); const c = e === "A" ? C.a : C.b; gr.addColorStop(0, "#fff"); gr.addColorStop(.35, c); gr.addColorStop(1, c); dot(g, q[0], q[1], r, gr, C.bg); }]); } }
    for (const a of [0, 1, 2]) for (const i of [0, 1]) for (const j of [0, 1]) { const p = [i, j]; p.splice(a, 0, 0); const q = [i, j]; q.splice(a, 0, 1); const P = T(p), Q = T(q); it.push([(P[2] + Q[2]) / 2 + .01, () => ln(g, P[0], P[1], Q[0], Q[1], C.mut, 1.3)]); }
    let msg = "(000) beschreibt keine Ebene."; const H = [s.h, s.k, s.l];
    if (H.some(v => v)) {
      const L = Math.hypot(...H), neg = H.reduce((a, v) => a + Math.min(0, v), 0), pos = H.reduce((a, v) => a + Math.max(0, v), 0), o = neg + 1 <= pos ? neg + 1 : 0; // nächste Ebene der Schar durch die Zelle
      if (s.pl) { const pt = []; for (const a of [0, 1, 2]) for (const i of [0, 1]) for (const j of [0, 1]) { const p = [i, j]; p.splice(a, 0, 0); if (!H[a]) continue; const t = (o - p.reduce((q, v, z) => q + v * H[z], 0)) / H[a]; if (t >= -1e-9 && t <= 1 + 1e-9) { p[a] = t; if (!pt.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6)) pt.push(p); } }
        if (pt.length > 2) { const c = [0, 1, 2].map(i => pt.reduce((a, p) => a + p[i], 0) / pt.length), e1 = pt[0].map((v, i) => v - c[i]), e2 = [H[1] * e1[2] - H[2] * e1[1], H[2] * e1[0] - H[0] * e1[2], H[0] * e1[1] - H[1] * e1[0]], an = p => { const d = p.map((v, i) => v - c[i]); return Math.atan2(d.reduce((a, v, i) => a + v * e2[i], 0) / L, d.reduce((a, v, i) => a + v * e1[i], 0)); }; pt.sort((a, b) => an(a) - an(b)); const Q = pt.map(T); it.push([T(c)[2], () => { g.beginPath(); Q.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.globalAlpha = .42; g.fillStyle = C.c; g.fill(); g.globalAlpha = 1; g.strokeStyle = C.c; g.lineWidth = 2; g.stroke(); }]); } }
      msg = `Ebene (${H.map(v => v < 0 ? Math.abs(v) + "\u0305" : v).join("")}): d = a/√(h²+k²+l²) = <b>${fx(1 / L, 3)} a</b>`;
    }
    it.sort((a, b) => b[0] - a[0]).forEach(f => f[1]());
    const o = T([0, 0, 0]); [["a", [1.18, 0, 0]], ["b", [0, 1.18, 0]], ["c", [0, 0, 1.18]]].forEach(([l, p]) => { const q = T(p); ln(g, o[0], o[1], q[0], q[1], C.ink, 1, [2, 3]); txt(g, l, q[0], q[1], C.ink, "center"); });
    const mono = Object.keys(S.f).length === 1, pf = 4 / 3 * Math.PI * S.r ** 3 * S.at.length;
    return `<b>${S.n}</b> (z. B. ${S.ex}) · ${S.at.length} Atom${S.at.length > 1 ? "e" : ""} je konventioneller Zelle · ${S.nn} nächste Nachbarn${mono ? ` · Packungsdichte ${fx(pf * 100, 0)} %` : ""}<br>${msg}`;
  }
};
W.stapel = {
  t: "Stapelfolgen dichtest gepackter Ebenen", h: .5,
  d: "Lege Schicht für Schicht. Die dritte Schicht entscheidet: wieder über A (hcp) oder über die freie Lücke C (ccp = fcc).",
  c: [O("f", "Folge", [["AB", "AB … hcp"], ["ABC", "ABC … ccp/fcc"], ["ABAC", "ABAC … dhcp"], ["ABCAB|ABC", "ccp mit intrinsischem Stapelfehler"]], "ABC"), R("n", "Schichten", 1, 8, 1, 3)],
  draw(g, w, h, s, C) {
    const seq = s.f.includes("|") ? "ABCABABC" : s.f.repeat(8).slice(0, 8), r = Math.min(w * .6 / 12.6, h / 9.2), col = { A: C.a, B: C.b, C: C.d }, off = { A: [0, 0], B: [1, 1 / Math.sqrt(3)], C: [2, 2 / Math.sqrt(3)] };
    g.save(); g.beginPath(); g.rect(0, 0, w * .62, h); g.clip();
    for (let i = 0; i < s.n; i++) { const L = seq[i], sz = 4; g.globalAlpha = i === s.n - 1 ? .85 : .6; for (let y = 0; y < sz; y++) for (let x = 0; x < sz; x++) dot(g, w * .05 + r * (1.2 + 2 * x + (y & 1) + off[L][0]), r * (1.3 + y * Math.sqrt(3) + off[L][1]), r * .97, col[L], C.bg); } g.restore(); g.globalAlpha = 1;
    const x0 = w * .74, hh = (h - 40) / 8; for (let i = 0; i < s.n; i++) { const y = h - 20 - i * hh, L = seq[i]; for (let x = 0; x < 3; x++) dot(g, x0 + (x + off[L][0] / 3) * hh * .95, y - hh / 2, hh * .42, col[L]); txt(g, L, x0 - hh * .9, y - hh / 2 + 5, col[L], "center", "700 15px Schibsted"); }
    txt(g, "Draufsicht", 6, h - 6, C.mut); txt(g, "Seitenansicht", x0 - 16, h - 6, C.mut);
    return `Folge: <b>${seq.slice(0, s.n).split("").join(" ")}</b> — ${s.f.includes("|") ? "eine C-Ebene fehlt (…ABCAB|ABC…): intrinsischer Stapelfehler" : "jede Folge ist gleich dicht gepackt (74 %), jedes Atom hat 12 nächste Nachbarn"}`;
  }
};
// ===== Kapitel 2 =====
W.spalt = {
  t: "Vom Mehrfachspalt zum Kristall", h: .46,
  d: "Erhöhe N: Die Hauptmaxima werden schärfer, bleiben aber an ihrem Ort. Ändere danach d (Lage) und b (Einhüllende).",
  c: [R("N", "Spalte N", 2, 40, 1, 4), R("d", "Abstand d", 1000, 4000, 50, 2000, "nm"), R("b", "Breite b", 100, 900, 20, 500, "nm"), R("l", "λ", 380, 750, 5, 500, "nm")],
  draw(g, w, h, s, C) {
    const p = plot(g, C, [40, 26, w - 56, h - 74], [-60, 60], [0, 1.05], { xt: [-60, -40, -20, 0, 20, 40, 60].map(v => [v, v + "°"]), xl: "Beugungswinkel θ", yl: "I / I₀" }), sn = x => Math.sin(x * Math.PI / 180);
    const env = x => { const q = Math.PI * s.b * sn(x) / s.l; return Math.abs(q) < 1e-6 ? 1 : (Math.sin(q) / q) ** 2; };
    p.clip(() => { g.beginPath(); const n = w * 6; for (let i = 0; i <= n; i++) { const x = -60 + 120 * i / n, q = Math.PI * s.d * sn(x) / s.l, z = Math.sin(q), I = env(x) * (Math.abs(z) < 1e-6 ? 1 : (Math.sin(s.N * q) / z / s.N) ** 2); i ? g.lineTo(p.X(x), p.Y(I)) : g.moveTo(p.X(x), p.Y(I)); } g.strokeStyle = C.a; g.lineWidth = 1.6; g.stroke(); });
    p.fn(env, C.b, 1.6, [5, 4]); legend(g, [["Gitter aus N Spalten", C.a], ["Einhüllende (1 Spalt)", C.b, [5, 4]]], 50, 40);
    const t = Math.asin(s.l / s.d) * 180 / Math.PI; return `1. Hauptmaximum: sin θ₁ = λ/d → θ₁ = <b>${fx(t, 1)}°</b> · ${s.N - 2} Nebenmaxima dazwischen · Halbbreite ∝ 1/(N·d)`;
  }
};
W.bragg = {
  t: "Bragg-Reflexion: Gangunterschied und viele Ebenen", h: .5, hn: 1.3,
  d: "Suche den Winkel, bei dem der Gangunterschied genau λ ist. Vergleiche dann M = 2 mit M = 40 Netzebenen: Warum ist ein Kristallreflex so scharf?",
  c: [R("th", "θ", 5, 80, .5, 25, "°"), R("d", "d", 1, 4, .05, 2, "Å"), R("l", "λ", .5, 5, .01, 1.54, "Å"), R("M", "Netzebenen M", 2, 60, 1, 8), A("Auf Bragg-Winkel springen", s => { if (s.l <= 2 * s.d) s.th = Math.round(Math.asin(s.l / 2 / s.d) * 360 / Math.PI) / 2; })],
  draw(g, w, h, s, C) {
    const n = w < 520, a = n ? [0, 0, w, h * .48] : [0, 0, w * .52, h], T = s.th * Math.PI / 180, cx = a[2] / 2, y0 = a[3] * .3, u = a[3] * .14, D = s.d * u; g.save(); g.beginPath(); g.rect(...a); g.clip();
    for (let i = 0; i < 4; i++) { ln(g, 10, y0 + i * D, a[2] - 10, y0 + i * D, C.line, 1.5); for (let x = cx % 34; x < a[2]; x += 34) dot(g, x, y0 + i * D, 3.5, C.mut); }
    const L = 400, c = Math.cos(T), q = Math.sin(T); for (let i = 0; i < 2; i++) { const y = y0 + i * D; ln(g, cx - L * c, y - L * q, cx, y, C.a, 2); ln(g, cx, y, cx + L * c, y - L * q, C.b, 2); }
    const e = D * q; ln(g, cx - e * c, y0 + D - e * q, cx, y0 + D, C.c, 5); ln(g, cx, y0 + D, cx + e * c, y0 + D - e * q, C.c, 5); ln(g, cx, y0, cx - e * c, y0 + D - e * q, C.mut, 1, [3, 3]); ln(g, cx, y0, cx + e * c, y0 + D - e * q, C.mut, 1, [3, 3]);
    txt(g, "d", 14, y0 + D / 2 + 4, C.ink); txt(g, "2 · d sin θ", cx + 14, y0 + D + 18, C.c); g.restore();
    const p = plot(g, C, n ? [40, h * .56, w - 54, h * .44 - 48] : [w * .52 + 44, 26, w * .48 - 58, h - 72], [5, 80], [0, 1.05], { xt: [20, 40, 60, 80].map(v => [v, v + "°"]), xl: "θ", yl: "Intensität (normiert)" });
    const I = x => { const f = 2 * Math.PI * s.d * Math.sin(x * Math.PI / 180) / s.l, z = Math.sin(f); return Math.abs(z) < 1e-6 ? 1 : (Math.sin(s.M * f) / z / s.M) ** 2; };
    p.clip(() => { g.beginPath(); for (let i = 0; i <= 2400; i++) { const x = 5 + 75 * i / 2400; i ? g.lineTo(p.X(x), p.Y(I(x))) : g.moveTo(p.X(x), p.Y(I(x))); } g.strokeStyle = C.a; g.lineWidth = 1.6; g.stroke(); }); p.v(s.th, C.c); p.dot(s.th, I(s.th), C.c, 5);
    const ds = 2 * s.d * Math.sin(T) / s.l; return `Gangunterschied 2d sin θ = <b>${fx(ds)} λ</b> → I = ${fx(I(s.th) * 100, 0)} % · ` + (s.l > 2 * s.d ? "λ > 2d: <b>gar kein Reflex möglich</b>" : `Bragg-Winkel (n = 1): ${fx(Math.asin(s.l / 2 / s.d) * 180 / Math.PI, 1)}°`);
  }
};
W.ewald = {
  t: "Ewald-Konstruktion", h: .62, hn: 1, 
  d: "Drehe den Kristall oder verkürze λ. Ein Reflex entsteht nur, wenn ein reziproker Gitterpunkt auf dem Kreis liegt.",
  c: [R("ph", "Kristall drehen", 0, 90, .5, 10, "°"), R("k", "k₀ = 2π/λ (in a*)", 1, 6, .05, 2.6), B("po", "polychromatisch (k₀ bis 1,35 k₀)")],
  draw(g, w, h, s, C) {
    const u = Math.min(w, h) / (2.35 * s.k * (s.po ? 1.35 : 1)), x0 = w / 2 + s.k * u * .95, y0 = h / 2, f = s.ph * Math.PI / 180, c = Math.cos(f), q = Math.sin(f), M = [x0 - s.k * u, y0]; let hit = [];
    if (s.po) { g.beginPath(); g.arc(x0 - 1.35 * s.k * u, y0, 1.35 * s.k * u, 0, 7); g.arc(...M, s.k * u, 0, 7, true); g.fillStyle = C.sf; g.fill("evenodd"); g.beginPath(); g.arc(x0 - 1.35 * s.k * u, y0, 1.35 * s.k * u, 0, 7); g.strokeStyle = C.mut; g.stroke(); }
    g.beginPath(); g.arc(...M, s.k * u, 0, 7); g.strokeStyle = C.a; g.lineWidth = 2; g.stroke();
    for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) { const X = i * c - j * q, Y = i * q + j * c, x = x0 + X * u, y = y0 - Y * u; if (x < -5 || y < -5 || x > w + 5 || y > h + 5) continue; const e = Math.hypot(X + s.k, Y) - s.k, e2 = Math.hypot(X + 1.35 * s.k, Y) - 1.35 * s.k, on = (i || j) && (s.po ? e > 0 && e2 < 0 || Math.abs(e) < .03 : Math.abs(e) < .03); if (on) hit.push([i, j, x, y, X, Y]); dot(g, x, y, on ? 7 : 3.5, on ? C.c : C.mut); }
    arr(g, ...M, x0, y0, C.ink, 2.5); txt(g, "k₀", (M[0] + x0) / 2, y0 + 18, C.ink); txt(g, "M", M[0] - 14, M[1] + 4, C.mut); txt(g, "0", x0 + 8, y0 + 14, C.ink);
    if (!s.po) hit.slice(0, 6).forEach(p => { arr(g, ...M, p[2], p[3], C.b, 2.2); arr(g, x0, y0, p[2], p[3], C.c, 1.6); });
    return hit.length ? `<b>${hit.length} Reflex${hit.length > 1 ? "e" : ""}</b>: ${hit.slice(0, 8).map(p => `(${p[0]} ${p[1]})`).join(", ")}${hit.length > 8 ? " …" : ""} — dort gilt k − k₀ = r*` : "Kein Gitterpunkt auf der Ewaldkugel → kein Reflex. Drehe den Kristall weiter!";
  }
};
W.strukturfaktor = {
  t: "Strukturfaktor: welche Reflexe fehlen?", h: .46,
  d: "Vergleiche sc mit bcc und fcc: Gleiche Linienlagen, aber Auslöschungen. CsCl sieht fast wie sc aus. Warum löscht sich dort nichts vollständig aus?",
  c: [O("st", "Struktur", Object.entries(PH.STR).map(([k, v]) => [k, v.n]), "bcc"), R("a", "Gitterparameter a", 3, 6, .02, 4, "Å"), R("l", "λ", .7, 2.3, .01, 1.54, "Å")],
  draw(g, w, h, s, C) {
    const p = plot(g, C, [40, 26, w - 56, h - 74], [10, 120], [0, 1.18], { xt: [20, 40, 60, 80, 100, 120].map(v => [v, v + "°"]), xl: "2θ", yl: "|S|² · Multiplizität (normiert)" }), L = [];
    for (let a = 1; a < 9; a++) for (let b = 0; b <= a; b++) for (let c = 0; c <= b; c++) { const N = a * a + b * b + c * c, q = s.l * Math.sqrt(N) / 2 / s.a; if (q >= 1) continue; const t = 2 * Math.asin(q) * 180 / Math.PI, m = (a === b && b === c ? 1 : a === b || b === c || a === c ? 3 : 6) * 2 ** [a, b, c].filter(v => v).length; if (t < 118) L.push([t, PH.S(s.st, a, b, c) * m, `${a}${b}${c}`]); }
    const y = p.Y(0); L.sort((a, b) => a[0] - b[0]); const Q = []; for (const v of L) { const e = Q[Q.length - 1]; if (e && Math.abs(e[0] - v[0]) < 1e-6) { e[1] += v[1]; e[2] += "/" + v[2]; } else Q.push([...v]); } const mx = Math.max(...Q.map(v => v[1])); let last = -99;
    for (const [t, I, n] of Q) { const x = p.X(t), z = I / mx < 1e-6; if (z) { ln(g, x, y, x, y - 14, C.b, 2, [3, 3]); } else ln(g, x, y, x, p.Y(I / mx), C.a, 3); if (x - last > 25) { txt(g, n, x, (z ? y - 14 : p.Y(I / mx)) - 5, z ? C.b : C.ink, "center"); last = x; } }
    const R = { sc: "keine Auslöschung", bcc: "nur h+k+l gerade", fcc: "h, k, l alle gerade oder alle ungerade", dia: "wie fcc, zusätzlich fehlen z. B. 200 und 222", cscl: "h+k+l gerade: f<sub>A</sub>+f<sub>B</sub> (stark), ungerade: f<sub>A</sub>−f<sub>B</sub> (schwach)", nacl: "fcc-Regel; alle gerade: f<sub>A</sub>+f<sub>B</sub>, alle ungerade: f<sub>A</sub>−f<sub>B</sub>", zns: "fcc-Regel, abgestufte Intensitäten" }[s.st];
    return `Regel: <b>${R}</b> <span class="mut">(strichliert = ausgelöscht; Modell mit f ∝ Z ohne Winkelabhängigkeit)</span>`;
  }
};
// ===== Kapitel 3 =====
W.keim = {
  t: "Kritische Keimgröße", h: .5,
  d: "Erhöhe die Übersättigung S: Barriere und kritischer Keim schrumpfen. Schalte dann den Impfkristall dazu.",
  c: [R("S", "Übersättigung S", 1.02, 3, .02, 1.6), R("si", "Oberflächenterm aσ (in k_BT)", 1, 4, .1, 2.2), B("im", "Impfkristall (heterogen)")],
  draw(g, w, h, s, C) {
    const A = s.si * (s.im ? .6 : 1), l = Math.log(s.S), f = n => -n * l + A * Math.cbrt(n * n), ns = (2 * A / 3 / l) ** 3, G = f(ns), mx = 100, p = plot(g, C, [44, 26, w - 60, h - 74], [0, mx], [-25, 40], { xt: [0, 25, 50, 75, 100], yt: [-20, 0, 20, 40], xl: "Teilchenzahl n im Keim", yl: "ΔG / k_BT" });
    p.fn(n => -n * l, C.b, 1.6, [5, 4]); p.fn(n => A * Math.cbrt(n * n), C.d, 1.6, [5, 4]); p.fn(f, C.a, 3); if (ns < mx && G < 40) { p.v(ns, C.c, "n*"); p.dot(ns, G, C.c, 6); }
    legend(g, [["Summe ΔG(n)", C.a], ["Oberfläche (n hoch ⅔)", C.d, [5, 4]], ["Volumen ∝ −n", C.b, [5, 4]]], 54, 42);
    return `Kritischer Keim n* = <b>${ns > 1e4 ? sci(ns) : fx(ns, 0)}</b> Teilchen, Barriere ΔG* = <b>${G > 1e4 ? sci(G) : fx(G, 1)} k<sub>B</sub>T</b> — ${G > 25 ? "spontan praktisch keine Keime (metastabil)" : G > 8 ? "Keimbildung selten" : "Keime entstehen massenhaft: viele kleine Kristalle"}`;
  }
};
W.loeslich = {
  t: "Löslichkeitskurve und Ostwald-Miers-Bereich", h: .5,
  d: "Bringe die Lösung in den metastabilen Bereich, einmal durch Abkühlen und einmal durch Verdunsten. Bei welcher Löslichkeitskurve hilft Abkühlen gar nicht?",
  c: [O("ty", "Löslichkeit", [["1", "stark steigend (KH₂PO₄)"], ["0", "flach (NaCl)"], ["-1", "retrograd (GaPO₄)"]]), R("T", "Temperatur", 5, 95, 1, 70, "°C"), R("c", "Konzentration", 5, 95, 1, 40)],
  draw(g, w, h, s, C) {
    const p = plot(g, C, [40, 26, w - 56, h - 74], [0, 100], [0, 100], { xt: [0, 25, 50, 75, 100], xl: "T (°C)", yl: "Konzentration (schematisch)" }), ty = +s.ty, L = T => ty > 0 ? 12 * Math.exp(T / 52) : ty < 0 ? 62 - .42 * T : 36 + .03 * T, O = T => L(T) * 1.28 + 3;
    p.clip(() => { const ar = (f, k, c, a) => { g.beginPath(); for (let T = 0; T <= 100; T += 2) g.lineTo(p.X(T), p.Y(f(T))); for (let T = 100; T >= 0; T -= 2) g.lineTo(p.X(T), p.Y(k(T))); g.globalAlpha = a; g.fillStyle = c; g.fill(); g.globalAlpha = 1; }; ar(O, () => 140, C.c, .15); ar(L, O, C.d, .25); });
    p.fn(L, C.a, 3); p.fn(O, C.c, 1.8, [6, 4]); const z = s.c > O(s.T) ? 2 : s.c > L(s.T) ? 1 : 0, col = [C.a, C.d, C.c][z];
    let T2 = null; for (let T = s.T; T >= 0; T--) if (L(T) < s.c) { T2 = T; break; } if (!z) { if (T2 != null) arr(g, p.X(s.T), p.Y(s.c), p.X(T2), p.Y(s.c), C.b, 1.6); arr(g, p.X(s.T), p.Y(s.c), p.X(s.T), p.Y(Math.min(98, L(s.T))), C.mut, 1.6); }
    p.dot(s.T, s.c, col, 8); legend(g, [["Löslichkeitskurve (gesättigt)", C.a], ["Ende des Ostwald-Miers-Bereichs", C.c, [6, 4]]], 50, 42);
    return [`<b>Untersättigt</b>: Kristalle lösen sich auf. ${T2 == null ? "Abkühlen führt hier nicht zur Sättigung, nur Verdunsten (↑)" + (ty < 0 ? " oder Erwärmen" : "") + "." : "Sättigung durch Abkühlen (←) oder Verdunsten (↑)."}`, "<b>Metastabil (Ostwald-Miers)</b>: Ein Impfkristall wächst, spontane Keime sind selten. Hier züchtet man Einkristalle.", "<b>Labil</b>: spontane homogene Keimbildung, viele kleine Kristallite statt eines Einkristalls."][z];
  }
};
// ===== Kapitel 4 =====
W.ring = {
  t: "Zyklische Randbedingungen quantisieren k", h: .5, hn: 1.2,
  d: "Verschiebe k stufenlos: Nur wenn die Welle nach der Länge L wieder an sich selbst anschließt, ist sie erlaubt.",
  c: [R("k", "k in Einheiten 2π/L", -4, 4, .05, 1.35), R("L", "Länge L", 1, 4, 1, 1)],
  draw(g, w, h, s, C) {
    const [a, b] = two(w, h, .55), p = plot(g, C, a, [0, 1.3], [-1.2, 1.2], { xt: [[0, "0"], [1, "L"]], xl: "x", yl: "Re ψ(x)" }), f = x => Math.cos(2 * Math.PI * s.k * x), ok = Math.abs(s.k - Math.round(s.k)) < .001;
    p.fn(f, C.a, 2.5, null, 0, 0, 1); p.fn(x => Math.cos(2 * Math.PI * s.k * (x - 1)), ok ? C.a : C.c, 2.5, [5, 3], 0, 1, 1.3); p.v(1, C.mut);
    const q = plot(g, C, b, [-4.3, 4.3], [0, 17], { xt: [[-4, "−4"], [-2, "−2"], 0, 2, 4], xl: "k / (2π/L₁)", yl: "ε(k)" }); q.fn(x => x * x, C.line, 2); for (let n = -20; n <= 20; n++) if (Math.abs(n / s.L) <= 4.2) q.dot(n / s.L, (n / s.L) ** 2, C.b, 3.5); q.dot(s.k / s.L, (s.k / s.L) ** 2, ok ? C.d : C.c, 7);
    return ok ? `<b>Erlaubt</b>: n = ${Math.round(s.k)}, ψ(0) = ψ(L), Energie ε ∝ n²/L². Abstand der k-Werte Δk = 2π/L${s.L > 1 ? `: mit ${s.L}-facher Länge liegen sie ${s.L}-mal so dicht` : ""}.` : "<b>Verboten</b>: Am Ort L passt die Welle nicht an ihren Anfang (Sprung in ψ).";
  }
};
W.radial = {
  t: "Radiale Aufenthaltswahrscheinlichkeit im H-Atom", h: .46,
  d: "Zähle die Nullstellen für verschiedene n und ℓ. Findest du die Regel N = n − ℓ − 1?",
  c: [R("n", "n", 1, 4, 1, 2), R("l", "ℓ", 0, 3, 1, 0), B("all", "alle ℓ dieser Schale zeigen")],
  draw(g, w, h, s, C) {
    const l = Math.min(s.l, s.n - 1), X = [6, 16, 28, 45][s.n - 1], y = [.6, .22, .13, .085][s.n - 1], p = plot(g, C, [44, 26, w - 60, h - 74], [0, X], [0, y], { xt: [0, 1, 2, 3, 4].map(i => Math.round(X * i / 4)), xl: "r / a₀", yl: "r² R²(r)" }), f = L => r => (r * PH.radial(s.n, L, r)) ** 2, co = [C.a, C.b, C.d, C.c];
    if (s.all) { for (let i = 0; i < s.n; i++) p.fn(f(i), co[i], 2); legend(g, Array.from({ length: s.n }, (_, i) => [`${s.n}${"spdf"[i]}`, co[i]]), w - 80, 40); } else p.fn(f(l), co[l], 2.5, null, 1);
    let m = 0, r0 = 0; for (let r = 0; r < X; r += .02) { const v = f(l)(r); if (v > m) { m = v; r0 = r; } } if (!s.all) p.v(r0, C.mut);
    return `<b>${s.n}${"spdf"[l]}</b>: ${s.n - l - 1} Nullstelle${s.n - l === 2 ? "" : "n"} (Knoten) außerhalb des Ursprungs · wahrscheinlichster Abstand ${fx(r0, 1)} a₀ ≈ ${fx(r0 * .529, 1)} Å · Zustände in Schale n = ${s.n}: n² = ${s.n ** 2}, mit Spin ${2 * s.n ** 2}${s.l > l ? " (ℓ ist höchstens n − 1)" : ""}`;
  }
};
W.lj = {
  t: "Lennard-Jones gegen Coulomb", h: .5,
  d: "Zerlege das Potential in Anziehung und Abstoßung. Blende dann die Coulomb-Anziehung ein und vergleiche Reichweite und Tiefe.",
  c: [R("e", "ε", 5, 20, .5, 10, "meV"), R("s", "σ", 2.5, 4, .05, 3.4, "Å"), B("p", "Einzelterme", true), B("c", "Coulomb zum Vergleich")],
  draw(g, w, h, s, C) {
    const p = plot(g, C, [48, 26, w - 64, h - 74], [2, 10], [-25, 25], { xt: [2, 4, 6, 8, 10], yt: [-20, -10, 0, 10, 20], xl: "Abstand R (Å)", yl: "V (meV)" }), a = r => -4 * s.e * (s.s / r) ** 6, b = r => 4 * s.e * (s.s / r) ** 12, r0 = 2 ** (1 / 6) * s.s;
    if (s.p) { p.fn(a, C.b, 1.6, [5, 4]); p.fn(b, C.d, 1.6, [5, 4]); } if (s.c) p.fn(r => -14400 / r, C.c, 2.5); p.fn(r => a(r) + b(r), C.a, 3); p.hl(0, C.mut); p.dot(r0, -s.e, C.c, 6); p.v(r0, C.c, "R₀");
    legend(g, [["Summe V(R)", C.a], ["van der Waals −1/R⁶", C.b, [5, 4]], ["Pauli +1/R¹²", C.d, [5, 4]]], w - 175, 40);
    return `R₀ = 2<sup>1/6</sup> σ = <b>${fx(r0)} Å</b>, Tiefe V(R₀) = −ε = <b>−${fx(s.e, 1)} meV</b>` + (s.c ? ` · Coulomb bei R₀: −${fx(14.4 / r0, 1)} <b>eV</b>, also rund ${fx(14400 / r0 / s.e, 0)}-mal tiefer und weit außerhalb des Bildes` : "");
  }
};
W.h2 = {
  t: "Bindend und antibindend (LCAO)", h: .5, hn: 1.2,
  d: "Führe die Atome zusammen. Beobachte die Dichte genau in der Mitte zwischen den Kernen.",
  c: [R("R", "Kernabstand R", 1, 8, .1, 2.5, "a₀")],
  draw(g, w, h, s, C) {
    const S = Math.exp(-s.R) * (1 + s.R + s.R ** 2 / 3), f = (x, c) => Math.exp(-Math.abs(x - c)) / Math.sqrt(Math.PI), A = x => f(x, -s.R / 2), Bb = x => f(x, s.R / 2), ps = x => (A(x) + Bb(x)) / Math.sqrt(2 * (1 + S)), pa = x => (A(x) - Bb(x)) / Math.sqrt(2 * (1 - S)), [a, b] = two(w, h);
    const p = plot(g, C, a, [-6, 6], [-.6, .6], { xt: [[-4, "−4"], 0, 4], xl: "x (a₀)", yl: "ψ entlang der Achse" }), q = plot(g, C, b, [-6, 6], [0, .3], { xt: [[-4, "−4"], 0, 4], xl: "x (a₀)", yl: "|ψ|²" }); p.hl(0, C.mut); p.fn(ps, C.a, 2.5); p.fn(pa, C.c, 2.5); q.fn(x => ps(x) ** 2, C.a, 2.5, null, 1); q.fn(x => pa(x) ** 2, C.c, 2.5); for (const o of [p, q]) for (const c of [-1, 1]) dot(g, o.X(c * s.R / 2), o.Y(0), 5, C.b);
    legend(g, [["bindend ψˢ", C.a], ["antibindend ψᵃ", C.c]], a[0] + 8, a[1] + 14);
    return `Überlappintegral S<sub>AB</sub> = <b>${fx(S)}</b> · Dichte in der Mitte: bindend ${fx(ps(0) ** 2, 3)}, antibindend ${fx(0, 0)} → Nur der bindende Zustand hält Ladung zwischen den Kernen.`;
  }
};
// ===== Kapitel 5 =====
W.drude = {
  t: "Drude-Modell: Stöße und Driftgeschwindigkeit", h: .5, anim: 1,
  d: "Ohne Feld ist die mittlere Geschwindigkeit null, obwohl alle Teilchen schnell sind. Schalte E ein und verändere τ.",
  c: [R("E", "Feld E", 0, 3, .1, 0), R("tau", "Stoßzeit τ", .2, 2, .1, .8)],
  draw(g, w, h, s, C) {
    const N = 60, H = h * .72; if (!s.p) { s.p = Array.from({ length: N }, () => { const f = Math.random() * 6.3; return [Math.random(), Math.random(), Math.cos(f), Math.sin(f)]; }); s.m = 0; s.hist = []; }
    for (let x = 0; x < 9; x++) for (let y = 0; y < 4; y++) dot(g, w * (x + .5) / 9, H * (y + .5) / 4, 9, C.line);
    let vx = 0; s.p.forEach((e, i) => { if (s.dt) { e[2] += s.E * s.dt * 1.2; if (Math.random() < s.dt / s.tau) { const f = Math.random() * 6.283; e[2] = Math.cos(f); e[3] = Math.sin(f); } e[0] = (e[0] + e[2] * s.dt * .16 + 1) % 1; e[1] = (e[1] + e[3] * s.dt * .3 + 1) % 1; } vx += e[2] / N; dot(g, e[0] * w, e[1] * H, i ? 4 : 6.5, i ? C.a : C.c); });
    if (s.dt) { s.m += (vx - s.m) * s.dt * .8; s.hist.push(vx); if (s.hist.length > 300) s.hist.shift(); }
    if (s.E) { arr(g, w - 20, 16, w - 90, 16, C.b, 2.5); txt(g, "E", w - 108, 20, C.b); }
    const y0 = h - 14, z = v => y0 - 20 - v * h * .055; ln(g, 0, z(0), w, z(0), C.mut); ln(g, 0, z(1.2 * s.E * s.tau), w, z(1.2 * s.E * s.tau), C.d, 1.5, [5, 4]); g.beginPath(); s.hist.forEach((v, i) => g.lineTo(w * i / 300, z(v))); g.strokeStyle = C.c; g.lineWidth = 2; g.stroke(); txt(g, "⟨v⟩ der Elektronen (strichliert: Erwartung eEτ/m)", 6, h - 5, C.mut);
    return `Driftgeschwindigkeit v<sub>D</sub> = eEτ/m → Leitfähigkeit σ₀ = ne²τ/m. ${s.E ? "Zwischen den Stößen wird beschleunigt, jeder Stoß „vergisst“ die Richtung: Die Drift bleibt <b>konstant</b> → Ohm." : "Ohne Feld schwankt ⟨v⟩ nur statistisch um <b>0</b>."}`;
  }
};
W.hall = {
  t: "Hall-Effekt", h: .46,
  d: "Vergleiche die Ladungsträgertypen: Beide werden zur gleichen Seite abgelenkt, die Hall-Spannung kehrt sich trotzdem um.",
  c: [O("q", "Ladungsträger", [["-1", "Elektronen (−)"], ["1", "Löcher (+)"]]), R("B", "B-Feld", 0, 2, .1, 1, "T"), R("n", "Trägerdichte log₁₀ n (m⁻³)", 20, 29, .5, 28.5)],
  draw(g, w, h, s, C) {
    const q = +s.q, x0 = w * .12, x1 = w * .88, y0 = h * .24, y1 = h * .72; g.fillStyle = C.sf; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeStyle = C.mut; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
    arr(g, x0 - w * .08, (y0 + y1) / 2, x0 + 30, (y0 + y1) / 2, C.ink, 2.5); txt(g, "jₓ", x0 - w * .08, (y0 + y1) / 2 - 8, C.ink); for (let i = 0; i < 7; i++) { const x = x0 + (x1 - x0) * (i + .5) / 7; if (s.B) { g.beginPath(); g.arc(x, y0 + 22, 6, 0, 7); g.strokeStyle = C.d; g.stroke(); dot(g, x, y0 + 22, 2, C.d); } }
    txt(g, "B (aus der Ebene heraus)", x0, y0 - 24, C.d); // F = q v×B, j=+x, B=+z → F zeigt nach −y (unten) für beide Vorzeichen
    const n = Math.round(4 + s.B * 7); if (s.B) for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n; txt(g, q < 0 ? "−" : "+", x, y1 - 5, C.a, "center", "700 17px Schibsted"); txt(g, q < 0 ? "+" : "−", x, y0 + 13, C.b, "center", "700 17px Schibsted"); }
    const cx = w / 2, cy = (y0 + y1) / 2; dot(g, cx, cy, 11, C.a); txt(g, q < 0 ? "−" : "+", cx, cy + 5, "#fff", "center", "700 15px Schibsted"); arr(g, cx, cy, cx + q * 70, cy, C.a); txt(g, "v", cx + q * 80, cy + 4, C.a, "center"); if (s.B) { arr(g, cx, cy + 11, cx, cy + 11 + 22 * s.B, C.c); txt(g, "Lorentzkraft", cx + 8, cy + 30, C.c); }
    const R = q / 1.602e-19 / 10 ** s.n; return `R<sub>H</sub> = ${q < 0 ? "−" : "+"}1/(en) = <b>${sci(R)} m³/C</b> → Vorzeichen = Trägertyp, Betrag = Trägerdichte. ${s.n < 26 ? "Kleine Dichte (Halbleiter): großes, gut messbares Signal." : "Metall: große Dichte, winziges Signal."}`;
  }
};
W.optik = {
  t: "Warum Metalle glänzen: Plasmafrequenz", h: .5, hn: 1.3,
  d: "Verändere die Elektronendichte. Unterhalb der Plasmafrequenz ist ε′ negativ und die Reflektivität nahe 1.",
  c: [R("n", "Elektronendichte n", .5, 20, .1, 5.9, "·10²² cm⁻³"), R("t", "Stoßzeit τ", 1, 40, 1, 10, "·10⁻¹⁵ s")],
  draw(g, w, h, s, C) {
    const wp = Math.sqrt(s.n * 1e28 * 1.602e-19 ** 2 / 8.854e-12 / 9.109e-31) * 6.582e-16, ga = 6.582e-16 / (s.t * 1e-15), e = x => { const d = x * x + ga * ga; return [1 - wp * wp / d, wp * wp * ga / x / d]; }, Rf = x => { const [a, b] = e(x), m = Math.hypot(a, b), n = Math.sqrt((m + a) / 2), k = Math.sqrt((m - a) / 2); return ((n - 1) ** 2 + k * k) / ((n + 1) ** 2 + k * k); }, [A, Bx] = two(w, h);
    const p = plot(g, C, A, [.5, 25], [-6, 1.5], { xt: [5, 10, 15, 20, 25], yt: [[-4, "−4"], [-2, "−2"], 0, 1], xl: "ħω (eV)", yl: "ε′(ω)" }), q = plot(g, C, Bx, [.5, 25], [0, 1.05], { xt: [5, 10, 15, 20, 25], yt: [0, .5, 1], xl: "ħω (eV)", yl: "Reflektivität R" });
    for (const o of [p, q]) { g.globalAlpha = .18; g.fillStyle = C.d; g.fillRect(o.X(1.65), o === p ? A[1] : Bx[1], o.X(3.1) - o.X(1.65), o === p ? A[3] : Bx[3]); g.globalAlpha = 1; o.v(wp, C.c, "ħωₚ"); } p.hl(0, C.mut); p.fn(x => e(x)[0], C.a, 2.5); q.fn(Rf, C.b, 2.5, null, 1);
    return `ω<sub>p</sub> = √(ne²/ε₀m) → ħω<sub>p</sub> = <b>${fx(wp, 1)} eV</b>. Sichtbares Licht (grün hinterlegt): R ≈ ${fx(Rf(2.3) * 100, 0)} %. <span class="mut">Reines Drude-Metall ohne gebundene Elektronen.</span>`;
  }
};
W.statistik = {
  t: "Maxwell-Boltzmann gegen Fermi-Dirac", h: .5,
  d: "Kühle auf 0 K ab: Die klassische Verteilung kollabiert bei v = 0, die Fermi-Dirac-Verteilung bleibt fast unverändert.",
  c: [R("T", "Temperatur", 0, 30000, 50, 300, "K"), R("e", "Fermi-Energie", 1.5, 12, .1, 5.5, "eV"), A("300 K", s => s.T = 300), A("0 K", s => s.T = 0)],
  draw(g, w, h, s, C) {
    const T = Math.max(20, s.T), vF = 593.1 * Math.sqrt(s.e), mu = PH.mu(s.e, T), c = 3 / vF ** 3, V = 2400, f = v => c * v * v * PH.fermi((v / 593.1) ** 2, mu, T), a2 = 3.8933 ** 2 * T, m = v => 4 / Math.sqrt(Math.PI) * v * v / Math.pow(2 * a2, 1.5) * Math.exp(-v * v / 2 / a2);
    const p = plot(g, C, [40, 26, w - 56, h - 74], [0, V], [0, 3.6 / vF], { xt: [0, 500, 1000, 1500, 2000], xl: "Tempo v (km/s)", yl: "Verteilungsdichte" }); p.fn(m, C.b, 2.5, null, 1); p.fn(f, C.a, 2.5, null, 1); p.v(vF, C.c, "v_F"); legend(g, [["klassisch (MB)", C.b], ["Quantengas (FD)", C.a]], w - 160, 42);
    return `Klassisch: √⟨v²⟩ = ${fx(Math.sqrt(3 * a2) * (s.T ? 1 : 0), 0)} km/s · Fermi-Tempo v<sub>F</sub> = <b>${fx(vF, 0)} km/s</b> (≈ ${fx(vF / 2997.92, 2)} % c₀), auch bei 0 K · T<sub>F</sub> = ${fx(s.e / PH.kB, 0)} K`;
  }
};
W.fermi = {
  t: "Zustandsdichte × Fermifunktion", h: .5, hn: 1.3,
  d: "Erhöhe T und beobachte, welche Elektronen sich überhaupt umverteilen können. Vergleiche 1D, 2D und 3D.",
  c: [R("T", "Temperatur", 0, 20000, 50, 300, "K"), O("d", "Dimension", [["3", "3D: D ∝ √ε"], ["2", "2D: D konstant"], ["1", "1D: D ∝ 1/√ε"]]), R("e", "ε_F", 2, 8, .1, 5.9, "eV")],
  draw(g, w, h, s, C) {
    const T = s.T, d = +s.d, mu = PH.mu(s.e, T, d), D = e => (e <= 0 ? 0 : (e / s.e) ** (d / 2 - 1)), F = e => PH.fermi(e, mu, Math.max(T, 1)), [a, b] = two(w, h), xt = [0, 2, 4, 6, 8, 10];
    const p = plot(g, C, a, [0, 10], [0, 1.1], { xt, yt: [0, .5, 1], xl: "ε (eV)", yl: "f(ε)" }), q = plot(g, C, b, [0, 10], [0, 1.8], { xt, xl: "ε (eV)", yl: "D(ε) und D·f" }); p.fn(F, C.a, 2.5); p.hl(.5, C.mut); if (mu > 0) p.v(mu, C.c, "μ"); q.fn(e => D(e), C.mut, 1.5, [5, 4]); q.fn(e => D(e) * F(e), C.b, 2.5, null, 1); q.v(s.e, C.c, "ε_F");
    const kT = PH.kB * T; return `k<sub>B</sub>T = ${fx(kT * 1000, 0)} meV, also ${fx(kT / s.e * 100, 1)} % von ε<sub>F</sub> → nur dieser Bruchteil nimmt Wärme auf · μ = <b>${fx(mu, 3)} eV</b>${d === 3 ? ` · c<sub>V</sub> ≈ ${fx(Math.PI ** 2 / 2 * kT / s.e, 3)} nk<sub>B</sub> statt klassisch 1,5 nk<sub>B</sub>` : ""}`;
  }
};
W.fermikreis = {
  t: "Zustände auffüllen: der Fermi-Kreis", h: .56, hn: 1,
  d: "Fülle Elektronen ein. Jeder Punkt nimmt zwei auf (Spin). Mit einem Feld verschiebt sich der ganze Kreis, der Strom entsteht aber nur am Rand.",
  c: [R("N", "Elektronen N", 2, 700, 2, 120), R("E", "Feldverschiebung δk", 0, 3, .1, 0)],
  draw(g, w, h, s, C) {
    const M = 14, u = Math.min(w, h) / 2 / 13.5, L = []; for (let x = -M; x <= M; x++) for (let y = -M; y <= M; y++) L.push([x * x + y * y, x, y]); L.sort((a, b) => a[0] - b[0]); const oc = new Set(L.slice(0, s.N / 2).map(p => p[1] + "," + p[2])), kF = Math.sqrt(s.N / 2 / Math.PI), cx = w / 2, cy = h / 2;
    ln(g, cx - 13 * u, cy, cx + 13 * u, cy, C.line); ln(g, cx, cy - 13 * u, cx, cy + 13 * u, C.line); txt(g, "kₓ", cx + 13 * u - 6, cy - 6, C.mut, "right"); txt(g, "k_y", cx + 6, cy - 12.5 * u + 6, C.mut);
    for (const [e, x, y] of L) { const o = oc.has(x + "," + y); if (!o || s.E) dot(g, cx + x * u, cy - y * u, 1.6, C.mut); if (o) { const X = x + s.E, nw = Math.hypot(X, y) > kF; dot(g, cx + X * u, cy - y * u, u * .33, s.E && nw ? C.c : C.a); } }
    g.beginPath(); g.arc(cx, cy, kF * u, 0, 7); g.strokeStyle = C.b; g.lineWidth = 2; g.setLineDash([6, 4]); g.stroke(); g.setLineDash([]);
    return `k<sub>F</sub> = √(2πn) → <b>${fx(kF)} · 2π/L</b> · ε<sub>F</sub> ∝ k<sub>F</sub>² = ${fx(kF * kF, 1)} · ${s.E ? "Zu jedem Zustand k im Inneren gibt es weiterhin einen bei −k: Strom tragen nur die <b>roten</b> Zustände am Rand." : "Symmetrisch gefüllt: Σk = 0, <b>kein Strom</b>."}`;
  }
};
// ===== Kapitel 6 =====
W.bandstruktur = {
  t: "Bandstruktur aus der Fundamentalgleichung", h: .62, hn: 1.75,
  d: "Beginne mit allen Koeffizienten auf 0 (freie Elektronen). Erhöhe dann nur V₁: Welche Lücke öffnet sich? Und welche gehört zu V₂?",
  c: [R("v1", "V₁", -.5, .5, .01, .12), R("v2", "V₂", -.5, .5, .01, 0), R("v3", "V₃", -.5, .5, .01, 0), O("z", "Anzahl Moden", [["3", "3 × 3"], ["5", "5 × 5"], ["7", "7 × 7"], ["11", "11 × 11"]], "7"), O("sch", "Zonenschema", [["r", "reduziert"], ["e", "erweitert"], ["p", "periodisch"]]), A("Zufallspotential (wie im Skript)", s => { for (let i = 1; i < 4; i++) s["v" + i] = Math.round((Math.random() * 2 - 1) / (i + 1) * 100) / 100; }), A("Alles auf 0", s => s.v1 = s.v2 = s.v3 = 0)],
  draw(g, w, h, s, C) {
    const V = [0, s.v1, s.v2, s.v3], z = +s.z, nb = Math.min(4, z), [a, b] = w < 520 ? [[40, 22, w - 54, h * .24], [40, h * .24 + 74, w - 54, h * .76 - 120]] : [[44, 24, w * .32 - 50, h - 72], [w * .32 + 44, 24, w * .68 - 60, h - 72]], K = s.sch === "r" ? .5 : 1.75, Em = s.sch === "r" ? 4.4 : 3.6, co = [C.a, C.b, C.d, C.c];
    const m = Math.max(.6, ...Array.from({ length: 60 }, (_, i) => Math.abs(PH.pot(i / 60, V)))) * 1.1, p = plot(g, C, a, [-.75, .75], [-m, m], { xt: [[-.5, "−a/2"], [0, "0"], [.5, "a/2"]], xl: "x", yl: "V(x)" }); p.hl(0, C.mut); p.fn(x => PH.pot(x, V), C.ink, 2.5);
    const q = plot(g, C, b, [-K, K], [-.6, Em], { xt: s.sch === "r" ? [[-.5, "−π/a"], [0, "Γ"], [.5, "π/a"]] : [-1.5, -1, -.5, 0, .5, 1, 1.5].map(v => [v, fx(v, 1).replace("-", "−")]), yt: [0, 1, 2, 3, 4].filter(v => v < Em), xl: s.sch === "r" ? "k (1. BZ)" : "k in G = 2π/a", yl: "ε(k) in ħ²G²/2m" });
    const n = 240, E = []; for (let i = 0; i <= n; i++) E.push(PH.bands(-.5 + i / n, V, z)); const gap = []; for (let j = 0; j < nb - 1; j++) { const t = Math.max(...E.map(e => e[j])), u = Math.min(...E.map(e => e[j + 1])); if (u - t > .004) { gap.push([j + 1, u - t]); q.clip(() => { g.globalAlpha = .16; g.fillStyle = C.c; g.fillRect(b[0], q.Y(u), b[2], q.Y(t) - q.Y(u)); g.globalAlpha = 1; }); } }
    if (s.sch !== "p") for (let G = s.sch === "e" ? 0 : -2; G <= (s.sch === "e" ? 0 : 2); G++) q.fn(k => (k + G) ** 2, C.mut, 1, [4, 4]);
    for (let j = 0; j < nb; j++) { if (s.sch === "e") { for (const sg of [-1, 1]) { const P = []; for (let i = 0; i <= 120; i++) { const k = sg * (j / 2 + i / 240), r = k - Math.round(k); P.push([k, PH.bands(r, V, z)[j]]); } q.pts(P, co[j], 2.8); } } else for (let G = s.sch === "p" ? -2 : 0; G <= (s.sch === "p" ? 2 : 0); G++) q.pts(E.map((e, i) => [-.5 + i / n + G, e[j]]), co[j], 2.8); }
    if (s.sch !== "r") for (const k of [-1.5, -1, -.5, .5, 1, 1.5]) if (s.sch === "e" || Math.abs(k * 2 % 2) === 1) q.v(k, C.mut);
    return (gap.length ? "Bandlücken: " + gap.map(([j, d]) => `Band ${j}/${j + 1}: <b>${fx(d)}</b> (1. Näherung 2|V<sub>${j}</sub>| = ${fx(2 * Math.abs(V[j] || 0))})`).join(" · ") : "Keine Lücke: freie Elektronen, nur in die 1. BZ zurückgefaltet.") + `<br><span class="mut">Strichliert: freie Elektronen. V<sub>G</sub> ist hier der Fourierkoeffizient, das Potential also V(x) = Σ 2V<sub>G</sub> cos(Gx).</span>`;
  }
};
W.bloch = {
  t: "Bloch-Funktion = ebene Welle × gitterperiodische Funktion", h: .46,
  d: "Schiebe k von 0 zur Zonengrenze. Dort wird aus der laufenden eine stehende Welle.",
  c: [R("k", "k in π/a", 0, 1, .02, .3), R("u", "Modulation durch das Gitter", 0, 1, .05, .5), B("st", "stehende Wellen an der Zonengrenze")],
  draw(g, w, h, s, C) {
    const p = plot(g, C, [20, 26, w - 36, h - 66], [-4, 4], [-2.2, 2.2], { xt: [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(v => [v, v ? v + "a" : "0"]), yl: s.st ? "|ψ|² an der Zonengrenze" : "Re ψ(x)" }), u = x => 1 + s.u * Math.cos(2 * Math.PI * x); for (let i = -4; i <= 4; i++) dot(g, p.X(i), p.Y(0), 8, C.line);
    if (s.st) { p.fn(x => 2 * Math.cos(Math.PI * x) ** 2, C.a, 2.5); p.fn(x => 2 * Math.sin(Math.PI * x) ** 2, C.c, 2.5); legend(g, [["|cos(Gx/2)|²: Ladung an den Rümpfen", C.a], ["|sin(Gx/2)|²: Ladung dazwischen", C.c]], 32, h - 66); return "Beide Lösungen haben dasselbe |k| = G/2, aber ihre Ladung sitzt an verschiedenen Orten im Potential → <b>zwei verschiedene Energien</b>. Ihr Abstand ist die Bandlücke."; }
    p.fn(x => u(x) * Math.cos(Math.PI * s.k * x), C.a, 2.5); p.fn(x => Math.cos(Math.PI * s.k * x), C.b, 1.6, [6, 4]); p.fn(x => u(x) - 0, C.d, 1.3); legend(g, [["Re ψ = u(x)·cos(kx)", C.a], ["ebene Welle", C.b, [6, 4]], ["u(x), gitterperiodisch", C.d]], 32, h - 80);
    return `Von Zelle zu Zelle ändert sich ψ nur um den Phasenfaktor e<sup>ika</sup> (hier ka = ${fx(s.k, 2)} π). |ψ|² ist deshalb <b>in jeder Zelle gleich</b>.`;
  }
};
W.bz2d = {
  t: "Brillouinzonen und Fermi-Kreis (2D)", h: .5, hn: 1.9,
  d: "Links zählt die Farbe die überschrittenen Braggebenen. Vergrößere k_F, bis der Kreis in die 2. und 3. Zone ragt. Rechts siehst du die Reste, zurückgefaltet in die 1. BZ.",
  c: [R("k", "k_F in 2π/a", .2, 1.2, .01, .85), R("q", "Seitenverhältnis b/a", .7, 1.4, .05, 1), O("m", "Links", [["z", "Zonen"], ["h", "Harrison-Konstruktion"]])],
  draw(g, w, h, s, C) {
    const n = w < 520, S = Math.floor(n ? Math.min(w, h * .48) : Math.min(w * .5, h)) - 8, b2 = 1 / s.q, G = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) if (i || j) G.push([i, j * b2]);
    const L = 1.25, N = Math.min(260, S), co = [C.a, C.b, C.d, C.c, C.mut, C.ink].map(rgb), bg = rgb(C.bg), key = [s.k, s.q, s.m, N, C.a].join(); const off = s.of || (s.of = document.createElement("canvas"));
    if (s.key !== key) { s.key = key; off.width = off.height = N; const o = off.getContext("2d"), I = o.createImageData(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = [(x + .5) / N * 2 * L - L, L - (y + .5) / N * 2 * L]; let c, a; if (s.m === "z") { const z = PH.zone(k, G); c = co[Math.min(5, z - 1)]; a = Math.hypot(...k) < s.k ? .85 : .28; } else { let m = 0; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (Math.hypot(k[0] - i, k[1] - j * b2) < s.k) m++; c = m ? co[Math.min(5, m - 1)] : bg; a = .7; } const q = (y * N + x) * 4; for (let i = 0; i < 3; i++) I.data[q + i] = c[i] * a + bg[i] * (1 - a); I.data[q + 3] = 255; } o.putImageData(I, 0, 0); }
    g.drawImage(off, 4, 4, S, S); const u = S / 2 / L, cx = 4 + S / 2, cy = 4 + S / 2; g.save(); g.beginPath(); g.rect(4, 4, S, S); g.clip();
    if (s.m === "z") { g.beginPath(); g.arc(cx, cy, s.k * u, 0, 7); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.stroke(); } g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(cx - u / 2, cy - u * b2 / 2, u, u * b2); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) dot(g, cx + i * u, cy + j * u * b2, 3.5, C.ink); g.restore();
    const ox = n ? 4 : w * .5 + 14, oy = n ? S + 34 : 24, W2 = (n ? w - 20 : w * .5 - 34) / 2, sz = Math.min(W2, (n ? h - S - 90 : h - 70) / 2) - 8, M = 64, occ = []; if (s.k2 !== key) { s.k2 = key; s.pc = [1, 2, 3, 4].map(z => { const c = document.createElement("canvas"); c.width = c.height = M; const o = c.getContext("2d"), I = o.createImageData(M, M); let cnt = 0; for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { const k = [(x + .5) / M - .5, (.5 - (y + .5) / M) * b2]; let m = 0; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (Math.hypot(k[0] - i, k[1] - j * b2) < s.k) m++; const on = m >= z; cnt += on; const q = (y * M + x) * 4, cc = on ? co[z - 1] : bg; for (let i = 0; i < 3; i++) I.data[q + i] = cc[i]; I.data[q + 3] = 255; } o.putImageData(I, 0, 0); return [c, cnt / M / M]; }); }
    s.pc.forEach(([c, f], i) => { const x = ox + (i % 2) * (sz + 16), y = oy + (i >> 1) * (sz + 34); g.drawImage(c, x, y, sz, sz); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(x, y, sz, sz); txt(g, `${i + 1}. BZ: ${fx(f * 100, 0)} % voll`, x, y + sz + 15, C.ink); occ.push(f); });
    const ne = 2 * Math.PI * s.k ** 2 / b2; return `Fläche des Fermi-Kreises entspricht <b>${fx(ne)} Elektronen je Zelle</b>. ${occ[1] < .001 ? "Nur die 1. Zone ist besetzt, die Fermi-Fläche liegt ganz in der 1. BZ." : occ[0] < .999 ? "1. und 2. Zone sind <b>beide teilweise</b> gefüllt: Metall trotz evtl. gerader Elektronenzahl." : "1. Zone voll, höhere Zonen teilweise gefüllt: 2. Zone lochartig, 3. Zone elektronenartige Taschen."}`;
  }
};
W.bz3d = {
  t: "Brillouinzonen in 3D (nach den Skripten BZ und BZ2+3)", h: .66, hn: 1, 
  drag: drag3,
  d: "Ziehen dreht den Körper. Wähle die Zone und lasse dann die Fermi-Kugel nur den besetzten Teil zeigen. Bei fcc mit 2 Elektronen (Ca) sieht man, warum es ein Metall ist.",
  c: [O("g", "Direktes Gitter", [["sc", "sc (fiktiv)"], ["bcc", "bcc (Alkalimetalle, Fe)"], ["fcc", "fcc (Cu, Ca, Al)"]], "fcc"), O("z", "Zone", [["1", "1. Brillouinzone"], ["2", "2. Brillouinzone"], ["3", "3. Brillouinzone"]]), B("f", "nur besetzter Teil (Fermi-Kugel)"), R("v", "Valenzelektronen pro Atom", 1, 4, 1, 1)],
  draw(g, w, h, s, C) {
    if (s.ry == null) { s.ry = .5; s.rx = .35; } const z = +s.z, at = { sc: 1, bcc: 2, fcc: 4 }[s.g], kF = Math.cbrt(3 * s.v * at / 8 / Math.PI), G = PH.recip(s.g, 2).filter(v => v[0] ** 2 + v[1] ** 2 + v[2] ** 2 <= 12).map(v => [...v, (v[0] ** 2 + v[1] ** 2 + v[2] ** 2) / 2]);
    const L = { sc: [.95, 1.1, 1.5], bcc: [1.1, 1.5, 1.6], fcc: [1.25, 1.75, 1.85] }[s.g][z - 1], N = s.moving ? 110 : 300, sz = Math.min(w, h), c = Math.cos(s.ry), d = Math.sin(s.ry), e = Math.cos(s.rx), f = Math.sin(s.rx), ax = [c, d, 0], up = [-f * d, f * c, e], dp = [-e * d, e * c, -f]; // Strahlrichtung dp (in den Schirm)
    const key = [s.g, s.z, s.f, s.f && s.v, s.ry, s.rx, N, C.a, C.bg].join(), of = s.of || (s.of = document.createElement("canvas"));
    if (s.key !== key) {
      s.key = key; of.width = of.height = N; const o = of.getContext("2d"), I = o.createImageData(N, N), ca = rgb(z === 1 ? C.a : z === 2 ? C.d : C.b), cf = rgb(C.c), nG = G.length, gd = G.map(v => v[0] * dp[0] + v[1] * dp[1] + v[2] * dp[2]), T = new Float64Array(nG), id = new Int32Array(nG);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const X = ((x + .5) / N * 2 - 1) * L, Y = (1 - (y + .5) / N * 2) * L, p0 = X * ax[0] + Y * up[0], p1 = X * ax[1] + Y * up[1], p2 = X * ax[2] + Y * up[2]; let n = 1, m = 0;
        for (let i = 0; i < nG; i++) { const v = G[i], q = v[0] * p0 + v[1] * p1 + v[2] * p2, r = gd[i]; if (Math.abs(r) < 1e-9) { if (q > v[3]) n++; continue; } if (r < 0) n++; const t = (v[3] - q) / r; if (t > -3 && t < 3) { let j = m++; while (j > 0 && T[j - 1] > t) { T[j] = T[j - 1]; id[j] = id[j - 1]; j--; } T[j] = t; id[j] = i; } else if (t <= -3) n += r > 0 ? 1 : -1; }
        const r2 = kF * kF - X * X - Y * Y, tf = r2 > 0 ? Math.sqrt(r2) : -1; let hit = null, sph = false, t0 = -3;
        for (let j = 0; j <= m; j++) { const t1 = j < m ? T[j] : 3; if (n === z) { if (!s.f) { hit = j ? id[j - 1] : null; if (j) { t0 = T[j - 1]; break; } } else if (tf > 0) { const a = Math.max(t0, -tf), b = Math.min(t1, tf); if (a < b - 1e-9) { sph = -tf > t0; hit = sph ? -1 : id[j - 1]; t0 = a; break; } } } if (j < m) { n += gd[id[j]] > 0 ? 1 : -1; t0 = t1; } }
        const q = (y * N + x) * 4; if (hit == null) continue; let nx, ny, nz; if (sph) { nx = (p0 + t0 * dp[0]) / kF; ny = (p1 + t0 * dp[1]) / kF; nz = (p2 + t0 * dp[2]) / kF; } else { const v = G[hit], l = Math.sqrt(2 * v[3]) * (gd[hit] > 0 ? -1 : 1); nx = v[0] / l; ny = v[1] / l; nz = v[2] / l; }
        const fr = -(nx * dp[0] + ny * dp[1] + nz * dp[2]), si = nx * ax[0] + ny * ax[1] + nz * ax[2], ob = nx * up[0] + ny * up[1] + nz * up[2], li = Math.max(.25, Math.min(1.15, .42 + .45 * Math.max(0, fr) + .3 * ob - .18 * si)), cc = sph ? cf : ca; for (let i = 0; i < 3; i++) I.data[q + i] = Math.min(255, cc[i] * li + 255 * Math.max(0, li - .85) * .5); I.data[q + 3] = 255;
      }
      o.putImageData(I, 0, 0);
    }
    g.imageSmoothingEnabled = true; g.drawImage(of, (w - sz) / 2, (h - sz) / 2, sz, sz); [["kₓ", [1, 0, 0]], ["k_y", [0, 1, 0]], ["k_z", [0, 0, 1]]].forEach(([l, v]) => { const a = v[0] * ax[0] + v[1] * ax[1] + v[2] * ax[2], b = v[0] * up[0] + v[1] * up[1] + v[2] * up[2]; arr(g, 44, h - 44, 44 + 30 * a, h - 44 - 30 * b, C.mut, 1.5); txt(g, l, 44 + 39 * a, h - 40 - 39 * b, C.mut, "center"); });
    if (s.f) legend(g, [["Fermi-Fläche", C.c], ["Zonengrenze", z === 1 ? C.a : z === 2 ? C.d : C.b]], 10, 20);
    const nm = { sc: "Würfel", bcc: "Rhombendodekaeder (reziprok zu bcc ist fcc)", fcc: "Oktaederstumpf (reziprok zu fcc ist bcc)" }[s.g], mn = { sc: .5, bcc: Math.SQRT1_2, fcc: Math.sqrt(3) / 2 }[s.g], pt = { sc: "ΓX", bcc: "ΓN", fcc: "ΓL" }[s.g];
    return `1. BZ: <b>${nm}</b>. Alle Zonen haben dasselbe Volumen. Freie Elektronen mit ${s.v} Valenzelektron${s.v > 1 ? "en" : ""}: k<sub>F</sub> = ${fx(kF, 3)} · 2π/a, kürzester Weg zum Rand ${pt} = ${fx(mn, 3)} · 2π/a → Kugel ${kF < mn ? "liegt <b>ganz in der 1. BZ</b>" : "<b>durchstößt</b> die Zonengrenze"}.`;
  }
};
W.lcao = {
  t: "Vom Atomniveau zum Band (Tight Binding)", h: .5, hn: 1.35,
  d: "Vergrößere die Zahl der Atome: Aus N Atomniveaus werden N dicht liegende Niveaus. Die Breite hängt nur vom Überlapp γ ab.",
  c: [R("N", "Atome N", 1, 40, 1, 2), R("g", "Überlapp γ", 0, 1, .02, .5), R("x", "k_x a", 0, 3.14, .02, 1.57)],
  draw(g, w, h, s, C) {
    const [a, b] = two(w, h, .42), p = plot(g, C, a, [0, 1], [-2.4, 2.4], { yl: "Niveaus der Kette, (ε + α)" }); for (let j = 1; j <= s.N; j++) { const e = -2 * s.g * Math.cos(j * Math.PI / (s.N + 1)); ln(g, p.X(.2), p.Y(e), p.X(.8), p.Y(e), C.a, 2); } p.hl(0, C.mut, "Atomniveau −α");
    const q = plot(g, C, b, [-Math.PI, Math.PI], [-2.4, 2.4], { xt: [[-Math.PI, "−π/a"], [0, "0"], [Math.PI, "π/a"]], xl: "k", yl: "ε(k) = −α − 2γ cos(ka)" }); const f = k => -2 * s.g * Math.cos(k); q.fn(f, C.b, 3); q.hl(2 * s.g, C.mut); q.hl(-2 * s.g, C.mut); q.dot(s.x, f(s.x), C.c, 6);
    return `Bandbreite in 1D: 4γ = <b>${fx(4 * s.g)}</b> (im sc-Gitter 12γ) · Steigung v ∝ 2γ sin(ka) = ${fx(2 * s.g * Math.sin(s.x))} · m* ∝ 1/γ${s.g ? `: ${s.g < .2 ? "schmales Band → <b>schwere</b> Elektronen" : "breites Band → leichte Elektronen"}` : ": ohne Überlapp sitzt das Elektron fest"}.`;
  }
};
// ===== Kapitel 7 =====
W.paket = {
  t: "Wellenpaket: Gruppengeschwindigkeit und Zerfließen", h: .46, anim: 1,
  d: "Mache das Paket in k schmäler: Im Ortsraum wird es breiter, zerfließt aber langsamer. Die Einhüllende läuft doppelt so schnell wie die Phasen.",
  c: [R("k", "mittleres k", 1, 8, .1, 4), R("dk", "Breite δk", .15, 1.2, .05, .5), A("Neustart", s => s.t = 0)],
  draw(g, w, h, s, C) {
    const t = s.t * 1.2 % (110 / s.k), sx = 1 / (2 * s.dk), be = t / (2 * sx * sx), st = sx * Math.sqrt(1 + be * be), x0 = s.k * t, A = Math.sqrt(sx / st), p = plot(g, C, [24, 26, w - 40, h - 62], [-10, 110], [-1.1, 1.1], { xl: "x", yl: "Re Ψ und |Ψ|²" });
    p.clip(() => { g.beginPath(); for (let i = 0; i <= w * 4; i++) { const x = -10 + 120 * i / (w * 4), u = x - x0, e = Math.exp(-u * u / 4 / st / st), ph = s.k * u + s.k * s.k * t / 2 + u * u * be / (4 * st * st) - Math.atan(be) / 2; g.lineTo(p.X(x), p.Y(A * e * Math.cos(ph))); } g.strokeStyle = C.a; g.lineWidth = 1.2; g.stroke(); }); p.fn(x => A * A * Math.exp(-((x - x0) ** 2) / 2 / st / st), C.c, 2.5, null, 1); p.v(x0, C.c, "v_g·t"); p.v(x0 / 2, C.b); if (p.X(x0) - p.X(x0 / 2) > 45) txt(g, "Phase", p.X(x0 / 2) - 4, 38, C.b, "right");
    return `v<sub>g</sub> = ħk/m, v<sub>ph</sub> = v<sub>g</sub>/2 · Breite jetzt δx = <b>${fx(st)}</b> (Start ${fx(sx)}) · δx·δk = ${fx(st * s.dk)} ≥ ½`;
  }
};
W.dynamik = {
  t: "Band, Geschwindigkeit, effektive Masse und Strom", h: .95, hn: 1.75,
  d: "Fülle das Band ganz (100 %) und lege ein Feld an: Es fließt kein Strom. Fülle es dann nur teilweise. Wo wird die effektive Masse negativ?",
  c: [R("V", "V_G", .03, .3, .01, .12), R("f", "Füllung unteres Band", 0, 100, 1, 50, "%"), R("d", "Verschiebung δk durch das Feld", 0, .12, .005, 0)],
  draw(g, w, h, s, C) {
    const E = k => { k = k - Math.round(k); return PH.twoBand(Math.abs(k), s.V); }, D = 1e-3, v = (k, n) => (E(k + D)[n] - E(k - D)[n]) / 2 / D, im = (k, n) => (E(k + D)[n] - 2 * E(k)[n] + E(k - D)[n]) / D / D / 2, H = (h - 46) / 3, xt = [[-.5, "−π/a"], [0, "Γ"], [.5, "π/a"]], bx = i => [44, 22 + i * H, w - 58, H - 48];
    const p = plot(g, C, bx(0), [-.5, .5], [-.25, 1.3], { xt, yl: "ε(k)" }), q = plot(g, C, bx(1), [-.5, .5], [-2, 2], { xt, yl: "Geschwindigkeit v ∝ dε/dk" }), r = plot(g, C, bx(2), [-.5, .5], [-4, 4], { xt, yt: [[1, "1"], [0, "0"], [-1, "−1"]], yl: "effektive Masse m*/m", xl: "" }), kF = s.f / 200;
    p.fn(k => E(k)[1], C.b, 2); p.fn(k => E(k)[0], C.mut, 1.5); q.fn(k => v(k, 1), C.b, 1.2, [4, 4]); q.fn(k => v(k, 0), C.mut, 1.5); q.hl(0, C.mut); r.hl(0, C.mut); const mp = []; for (let i = 0; i <= 600; i++) mp.push(-.5 + i / 600); for (const n of [0, 1]) { let sg = []; const co = n ? C.b : C.a; for (const k of mp) { const m = 1 / im(k, n); if (Math.abs(m) > 9 || Math.abs(k) < .004) { r.pts(sg, co, n ? 1.2 : 2.5); sg = []; } else sg.push([k, m]); } r.pts(sg, co, n ? 1.2 : 2.5); }
    let J = 0; const M = 100; for (let i = 0; i < M; i++) { const k0 = (i + .5) / M - .5; if (Math.abs(k0) > kF) continue; let k = k0 + s.d; if (k > .5) k -= 1; p.dot(k, E(k)[0], C.a, 3); const V = v(k, 0); J += V / M; q.clip(() => { const x = q.X(k), W0 = (w - 58) / M * .8; g.fillStyle = V > 0 ? C.a : C.c; g.globalAlpha = .55; g.fillRect(x - W0 / 2, Math.min(q.Y(0), q.Y(V)), W0, Math.abs(q.Y(V) - q.Y(0))); g.globalAlpha = 1; }); }
    if (Math.abs(J) < 1e-3) J = 0; const mF = kF > 0 && kF < .5 ? 1 / im(kF, 0) : null; return `Summe der Geschwindigkeiten (Strom): <b>${fx(J, 3)}</b> — ` + (s.f >= 100 ? "volles Band: Jedes v hat ein Gegenstück −v, <b>auch mit Feld</b> → Isolator." : s.f === 0 ? "leeres Band." : s.d ? "teilgefüllt: Die Verschiebung hebt die Symmetrie auf → <b>Metall</b>." : "ohne Feld heben sich alle Beiträge auf.") + (mF ? ` m* an der Fermi-Kante: ${fx(mF)} m${mF < 0 ? " (negativ: lochartig)" : ""}` : "");
  }
};
W.halbleiter = {
  t: "Vorschau: Metall, Halbleiter, Isolator", h: .5,
  d: "Verändere die Lücke bei Raumtemperatur. Wie stark ändert sich die Zahl der thermisch angeregten Elektronen?",
  c: [R("g", "Bandlücke E_g", 0, 6, .02, 1.12, "eV"), R("T", "Temperatur", 50, 1000, 10, 300, "K"), A("Ge 0,66 eV", s => s.g = .66), A("Si 1,12 eV", s => s.g = 1.12), A("Diamant 5,5 eV", s => s.g = 5.5)],
  draw(g, w, h, s, C) {
    const p = plot(g, C, [44, 26, w * .5, h - 60], [0, 1], [-4, 8], { yt: [[-2, "−2"], 0, 2, 4, 6], yl: "Energie (eV)" }), kT = PH.kB * s.T, y = p.Y, x = 44, W1 = w * .5; g.fillStyle = C.a; g.globalAlpha = .75; g.fillRect(x, y(0), W1, y(-4) - y(0)); g.globalAlpha = .22; g.fillStyle = C.b; g.fillRect(x, y(8), W1, Math.max(0, y(s.g) - y(8))); g.globalAlpha = 1; txt(g, "Valenzband (voll)", x + 10, y(-2), "#fff"); txt(g, "Leitungsband", x + 10, y(s.g) - 12, C.ink); p.hl(s.g / 2, C.c, "μ ≈ Mitte");
    const F = plot(g, C, [w * .5 + 76, 26, w * .5 - 92, h - 60], [0, 1], [-4, 8], { yl: "f(ε)", xt: [0, 1] }); const P = []; for (let e = -4; e <= 8; e += .03) P.push([PH.fermi(e, s.g / 2, s.T), e]); F.pts(P, C.c, 2.5);
    const b = Math.exp(-s.g / 2 / kT), L = Math.log10(b); return `Boltzmann-Faktor e<sup>−E_g/2k_BT</sup> = <b>${L < -300 ? "0" : b > .01 ? fx(b, 2) : sci(b)}</b> bei k<sub>B</sub>T = ${fx(kT * 1000, 0)} meV — ${s.g < .05 ? "keine Lücke: Halbmetall/Metall" : L > -14 ? "messbare Eigenleitung: Halbleiter" : "praktisch keine Ladungsträger: Isolator"}`;
  }
};
