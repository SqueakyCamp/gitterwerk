const P = require("../site/phys.js"), A = require("assert");
const near = (a, b, t, m) => A(Math.abs(a - b) <= t, `${m}: ${a} statt ${b}`);
const e = P.eig([[2, 1, 0], [1, 2, 1], [0, 1, 2]]); near(e[0], 2 - Math.SQRT2, 1e-9, "eig"); near(e[2], 2 + Math.SQRT2, 1e-9, "eig");
let b = P.bands(.5, [0, .02], 7); near(b[1] - b[0], .04, 5e-4, "Lücke = 2V_G");
b = P.bands(.23, [0], 5); near(b[0], .23 ** 2, 1e-9, "frei"); near(b[1], .77 ** 2, 1e-9, "frei");
near(P.twoBand(.5, .1)[1] - P.twoBand(.5, .1)[0], .2, 1e-9, "2-Band");
// jede Zone hat das Volumen der primitiven reziproken Zelle (sc 1, bcc 2, fcc 4)
for (const [t, v] of [["sc", 1], ["bcc", 2], ["fcc", 4]]) {
  // Zufallspunkte statt Raster (Rasterpunkte lägen genau auf Braggebenen)
  const G = P.recip(t, 3), c = Array(200).fill(0), L = { sc: 1.6, bcc: 1.9, fcc: 2.3 }[t], N = 250000;
  let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) c[P.zone([0, 0, 0].map(() => (2 * rnd() - 1) * L), G)]++;
  for (const z of [1, 2, 3]) near(c[z] * (2 * L) ** 3 / N / v, 1, .06, `Zonenvolumen ${t} ${z}`);
}
near(P.mu(5.9, 300), 5.9 * (1 - Math.PI ** 2 / 12 * (P.kB * 300 / 5.9) ** 2), 1e-3, "mu RT");
near(P.mu(5.9, 10000), 5.9 * (1 - Math.PI ** 2 / 12 * (P.kB * 1e4 / 5.9) ** 2), 5e-3, "mu heiß");
near(P.mu(50000 * P.kB, 25000) / P.kB, 37155.6, 5, "mu exakt (Polylog)"); near(P.mu(50000 * P.kB, 50000) / P.kB, -1073, 5, "mu exakt (Polylog)");
const au = P.free(5.9e28); near(au.eF, 5.5, .1, "eF Au"); near(au.vF / 1e6, 1.4, .02, "vF Au");
for (const [n, l] of [[1, 0], [2, 0], [2, 1], [3, 0], [3, 2], [4, 3]]) { let s = 0; for (let r = 0; r < 90; r += .005) s += (r * P.radial(n, l, r)) ** 2 * .005; near(s, 1, 1e-3, `Norm ${n}${l}`); }
near(P.S("bcc", 1, 0, 0), 0, 1e-9, "bcc 100"); near(P.S("fcc", 1, 1, 0), 0, 1e-9, "fcc 110"); near(P.S("dia", 2, 0, 0), 0, 1e-9, "dia 200"); near(P.S("nacl", 1, 1, 1), (4 * 6) ** 2, 1e-6, "NaCl 111"); A(P.S("fcc", 1, 1, 1) > 0);
for (const [t, s] of Object.entries(P.STR)) if (!["cscl", "nacl", "zns"].includes(t)) near(4 / 3 * Math.PI * s.r ** 3 * s.at.length, { sc: .5236, bcc: .6802, fcc: .7405, dia: .3401 }[t], 1e-3, "Packung " + t);
console.log("phys ok");
