// Rechenkern ohne DOM, damit er in Node testbar ist (tools/test_phys.js).
const PH = (() => {
  const kB = 8.617333e-5; // eV/K
  // Eigenwerte einer symmetrischen Matrix (Jacobi), aufsteigend
  function eig(A) {
    const n = A.length; A = A.map(r => r.slice());
    for (let sweep = 0; sweep < 40; sweep++) {
      let off = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
      if (off < 1e-18) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-14) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; }
        for (let k = 0; k < n; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; }
      }
    }
    return A.map((r, i) => r[i]).sort((a, b) => a - b);
  }
  // Fundamentalgleichung wie in Bandstruktur.py: k in Einheiten von b, Energie in ħ²b²/2m,
  // V = [V0, V_1, V_2 …] sind die Koeffizienten V_G auf den Nebendiagonalen.
  function bands(k, V, z) {
    const m = (z - 1) / 2, H = [];
    for (let i = -m; i <= m; i++) { const r = []; for (let j = -m; j <= m; j++) r.push(i === j ? (k + i) ** 2 + V[0] : (V[Math.abs(i - j)] || 0)); H.push(r); }
    return eig(H);
  }
  const pot = (x, V) => V.reduce((s, v, n) => s + (n ? 2 : 1) * v * Math.cos(2 * Math.PI * n * x), 0);
  const twoBand = (k, V) => { const a = k * k, b = (k - 1) ** 2, r = Math.sqrt((a - b) ** 2 + 4 * V * V); return [(a + b - r) / 2, (a + b + r) / 2]; };
  // Reziproke Gittervektoren (Einheiten 2π/a) der kubischen Bravaisgitter
  function recip(type, sh = 3) {
    const G = [];
    for (let h = -sh; h <= sh; h++) for (let k = -sh; k <= sh; k++) for (let l = -sh; l <= sh; l++) {
      if (!h && !k && !l) continue;
      if (type === "bcc" && (h + k + l) & 1) continue;
      if (type === "fcc" && !((h & 1) === (k & 1) && (k & 1) === (l & 1))) continue;
      G.push([h, k, l]);
    }
    return G;
  }
  // Zonennummer = 1 + Anzahl der überschrittenen Braggebenen (Definition aus BZ2+3_fcc_bcc_sc.py)
  function zone(k, G) { let n = 1; for (const g of G) { let d = 0, q = 0; for (let i = 0; i < g.length; i++) { d += k[i] * g[i]; q += g[i] * g[i]; } if (d > q / 2 + 1e-12) n++; } return n; }
  const fermi = (e, mu, T) => { const x = (e - mu) / (kB * Math.max(T, 1e-6)); return x > 60 ? 0 : x < -60 ? 1 : 1 / (Math.exp(x) + 1); };
  // chemisches Potential aus der Normierung n = ∫D f dε; D ∝ ε^(d/2-1); Substitution ε = u²
  function mu(eF, T, d = 3) {
    const p = d / 2, want = eF ** p / p, kT = kB * T;
    if (T < 1) return eF;
    const N = m => { const um = Math.sqrt(Math.max(m, 0) + 45 * kT), n = 1500, h = um / n; let s = 0; for (let i = 0; i <= n; i++) { const u = i * h; s += (i % n ? (i & 1 ? 4 : 2) : 1) * 2 * u ** (d - 1) * fermi(u * u, m, T); } return s * h / 3; };
    let a = -40 * kT, b = eF + 40 * kT;
    for (let i = 0; i < 50; i++) { const m = (a + b) / 2; N(m) < want ? a = m : b = m; }
    return (a + b) / 2;
  }
  // Freie Elektronen: n in m^-3
  const free = n => { const kF = Math.cbrt(3 * Math.PI ** 2 * n), vF = 1.054572e-34 * kF / 9.10938e-31, eF = (1.054572e-34 * kF) ** 2 / 2 / 9.10938e-31 / 1.602177e-19; return { kF, vF, eF, TF: eF / kB }; };
  // Radialfunktion Wasserstoff (a0 = 1), normiert
  function radial(n, l, r) {
    const f = k => { let p = 1; for (let i = 2; i <= k; i++) p *= i; return p; }, x = 2 * r / n, k = n - l - 1, a = 2 * l + 1;
    let L = 0; for (let i = 0; i <= k; i++) L += (-1) ** i * f(k + a) / (f(k - i) * f(a + i) * f(i)) * x ** i;
    return Math.sqrt((2 / n) ** 3 * f(k) / (2 * n * f(n + l))) * Math.exp(-x / 2) * x ** l * L;
  }
  // Basis der kubischen Strukturen: [Element, x,y,z]
  const F = [[0, 0, 0], [.5, .5, 0], [.5, 0, .5], [0, .5, .5]], I = [[0, 0, 0], [.5, .5, .5]], P = [[0, 0, 0]];
  const sh = (c, e, o) => c.map(p => [e, ...p.map((x, i) => (x + o[i]) % 1)]);
  const STR = {
    sc: { n: "kubisch primitiv (sc)", ex: "Po", at: sh(P, "A", [0, 0, 0]), f: { A: 20 }, nn: 6, r: .5 },
    bcc: { n: "kubisch raumzentriert (bcc)", ex: "Fe, Na, Cr", at: sh(I, "A", [0, 0, 0]), f: { A: 20 }, nn: 8, r: Math.sqrt(3) / 4 },
    fcc: { n: "kubisch flächenzentriert (fcc)", ex: "Cu, Al, Au", at: sh(F, "A", [0, 0, 0]), f: { A: 20 }, nn: 12, r: Math.SQRT2 / 4 },
    dia: { n: "Diamant", ex: "C, Si, Ge", at: [...sh(F, "A", [0, 0, 0]), ...sh(F, "A", [.25, .25, .25])], f: { A: 14 }, nn: 4, r: Math.sqrt(3) / 8 },
    cscl: { n: "CsCl-Struktur", ex: "CsCl, NiTi", at: [...sh(P, "A", [0, 0, 0]), ...sh(P, "B", [.5, .5, .5])], f: { A: 55, B: 17 }, nn: 8, r: Math.sqrt(3) / 4 },
    nacl: { n: "NaCl-Struktur", ex: "NaCl, MgO", at: [...sh(F, "A", [0, 0, 0]), ...sh(F, "B", [.5, .5, .5])], f: { A: 11, B: 17 }, nn: 6, r: .25 },
    zns: { n: "Zinkblende", ex: "ZnS, GaAs", at: [...sh(F, "A", [0, 0, 0]), ...sh(F, "B", [.25, .25, .25])], f: { A: 30, B: 16 }, nn: 4, r: Math.sqrt(3) / 8 },
  };
  function S(type, h, k, l) { let re = 0, im = 0; for (const [e, x, y, z] of STR[type].at) { const p = -2 * Math.PI * (h * x + k * y + l * z), f = STR[type].f[e]; re += f * Math.cos(p); im += f * Math.sin(p); } return re * re + im * im; }
  return { kB, eig, bands, pot, twoBand, recip, zone, fermi, mu, free, radial, STR, S };
})();
if (typeof module !== "undefined") module.exports = PH;
