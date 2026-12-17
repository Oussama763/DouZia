// DouZia — outils partagés par les simulations (aucune dépendance)
'use strict';
const ML = (() => {
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const colors = () => ({
    bg: css('--bg'), ink: css('--ink'), muted: css('--muted'), line: css('--line'), acc: css('--acc'),
    c: [css('--c1'), css('--c2'), css('--c3'), css('--c4')], ok: css('--ok'), bad: css('--bad'),
  });

  // Canvas net sur écrans haute densité ; coordonnées logiques w × h
  function canvas(id, w, h) {
    const cv = document.getElementById(id);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = w * dpr; cv.height = h * dpr;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { cv, ctx, w, h };
  }

  // Repère : [x0,x1] × [y0,y1] → pixels avec marge
  function frame(c, x0, x1, y0, y1, pad = 28) {
    const sx = v => pad + (v - x0) / (x1 - x0) * (c.w - 2 * pad);
    const sy = v => c.h - pad - (v - y0) / (y1 - y0) * (c.h - 2 * pad);
    const ix = px => x0 + (px - pad) / (c.w - 2 * pad) * (x1 - x0);
    const iy = py => y0 + (c.h - pad - py) / (c.h - 2 * pad) * (y1 - y0);
    return { sx, sy, ix, iy, x0, x1, y0, y1, pad };
  }

  function clear(c) { c.ctx.clearRect(0, 0, c.w, c.h); }

  function axes(c, f, opt = {}) {
    const k = colors(), ctx = c.ctx;
    ctx.strokeStyle = k.line; ctx.lineWidth = 1;
    ctx.strokeRect(f.pad, f.pad, c.w - 2 * f.pad, c.h - 2 * f.pad);
    ctx.fillStyle = k.muted; ctx.font = '11px system-ui,sans-serif';
    if (opt.xlabel) { ctx.textAlign = 'center'; ctx.fillText(opt.xlabel, c.w / 2, c.h - 6); }
    if (opt.ylabel) { ctx.save(); ctx.translate(10, c.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(opt.ylabel, 0, 0); ctx.restore(); }
    if (opt.ticks) {
      ctx.textAlign = 'center';
      for (const t of opt.ticks.x || []) ctx.fillText(String(t), f.sx(t), c.h - f.pad + 13);
      ctx.textAlign = 'right';
      for (const t of opt.ticks.y || []) ctx.fillText(String(t), f.pad - 4, f.sy(t) + 4);
    }
  }

  function dot(c, x, y, col, r = 5, shape = 'o') {
    const ctx = c.ctx; ctx.fillStyle = col; ctx.strokeStyle = colors().bg; ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (shape === 's') ctx.rect(x - r, y - r, 2 * r, 2 * r);
    else if (shape === 't') { ctx.moveTo(x, y - r - 1); ctx.lineTo(x + r + 1, y + r); ctx.lineTo(x - r - 1, y + r); ctx.closePath(); }
    else ctx.arc(x, y, r, 0, 7);
    ctx.fill(); ctx.stroke();
  }

  function curve(c, f, fn, col, width = 2, alpha = 1, n = 200) {
    const ctx = c.ctx; let started = false;
    ctx.save(); ctx.beginPath(); ctx.rect(f.pad, f.pad, c.w - 2 * f.pad, c.h - 2 * f.pad); ctx.clip();
    ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = width; ctx.beginPath(); started = false;
    for (let i = 0; i <= n; i++) {
      const x = f.x0 + (f.x1 - f.x0) * i / n, y = fn(x);
      if (!isFinite(y)) { started = false; continue; }
      const py = Math.max(-1e4, Math.min(1e4, f.sy(y)));
      started ? ctx.lineTo(f.sx(x), py) : ctx.moveTo(f.sx(x), py); started = true;
    }
    ctx.stroke(); ctx.restore();
  }

  // Petit graphique en lignes : series = [{name, color, pts:[[x,y],...], dash}]
  function lineChart(c, series, opt = {}) {
    clear(c);
    if (opt.logy) { // échelle logarithmique : on trace log10(y) et on étiquette en puissances de 10
      series = series.map(s => ({ ...s, pts: s.pts.map(p => [p[0], Math.log10(Math.max(p[1], 1e-6))]) }));
      const ys = series.flatMap(s => s.pts.map(p => p[1])).filter(isFinite);
      opt = { ...opt, y0: Math.floor(Math.min(...ys)), y1: Math.min(Math.ceil(Math.max(...ys)), opt.logmax ?? 2) };
      if (opt.vlineY != null) opt.vlineY = Math.log10(opt.vlineY);
    }
    const all = series.flatMap(s => s.pts).filter(p => isFinite(p[1]));
    if (!all.length) return;
    let x0 = opt.x0 ?? Math.min(...all.map(p => p[0])), x1 = opt.x1 ?? Math.max(...all.map(p => p[0]));
    let y0 = opt.y0 ?? 0, y1 = opt.y1 ?? Math.max(...all.map(p => p[1])) * 1.1;
    if (opt.ymaxCap) y1 = Math.min(y1, opt.ymaxCap);
    if (x1 === x0) x1 = x0 + 1; if (y1 <= y0) y1 = y0 + 1;
    const f = frame(c, x0, x1, y0, y1, 34);
    let yt = [y0, +(y0 + (y1 - y0) / 2).toPrecision(2), +y1.toPrecision(2)];
    axes(c, f, { xlabel: opt.xlabel, ylabel: opt.ylabel, ticks: { x: opt.xticks || [x0, x1], y: opt.logy ? [] : yt } });
    if (opt.logy) { // graduations 10^k
      const ctx = c.ctx; ctx.fillStyle = colors().muted; ctx.textAlign = 'right'; ctx.font = '11px system-ui,sans-serif';
      for (let e = Math.ceil(y0); e <= y1; e++) {
        ctx.fillText(e >= 0 ? String(10 ** e) : '1e' + e, f.pad - 4, f.sy(e) + 4);
        ctx.strokeStyle = colors().line; ctx.beginPath(); ctx.moveTo(f.pad, f.sy(e)); ctx.lineTo(c.w - f.pad, f.sy(e)); ctx.stroke();
      }
    }
    const ctx = c.ctx;
    ctx.save(); ctx.beginPath(); ctx.rect(f.pad, f.pad - 2, c.w - 2 * f.pad, c.h - 2 * f.pad + 4); ctx.clip();
    for (const s of series) {
      ctx.strokeStyle = s.color; ctx.lineWidth = s.width || 2; ctx.setLineDash(s.dash || []);
      ctx.beginPath();
      const top = y1 + .05 * (y1 - y0);
      s.pts.forEach((p, i) => i ? ctx.lineTo(f.sx(p[0]), f.sy(Math.min(p[1], top))) : ctx.moveTo(f.sx(p[0]), f.sy(Math.min(p[1], top))));
      ctx.stroke(); ctx.setLineDash([]);
      if (s.markers !== false) for (const p of s.pts) if (p[1] <= y1) dot(c, f.sx(p[0]), f.sy(p[1]), s.color, 3);
    }
    ctx.restore();
    if (opt.vline != null) {
      ctx.strokeStyle = colors().muted; ctx.setLineDash([4, 4]); ctx.beginPath();
      ctx.moveTo(f.sx(opt.vline), f.pad); ctx.lineTo(f.sx(opt.vline), c.h - f.pad); ctx.stroke(); ctx.setLineDash([]);
    }
    // légende directe en haut à droite
    ctx.font = '12px system-ui,sans-serif'; ctx.textAlign = 'right';
    series.forEach((s, i) => { ctx.fillStyle = s.color; ctx.fillText(s.name, c.w - f.pad - 4, f.pad + 14 + i * 15); });
    return f;
  }

  // Générateur pseudo-aléatoire reproductible (mulberry32)
  function rng(seed = 1) {
    let a = seed >>> 0;
    const r = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.gauss = () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    r.int = n => Math.floor(r() * n);
    r.shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = r.int(i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
    return r;
  }

  // Moindres carrés polynomiaux avec pénalité ridge λ (équations normales, Gauss pivot partiel).
  // Les x sont supposés dans [0,1] et ramenés à t = 2x−1 ∈ [−1,1] pour un meilleur conditionnement.
  function polyfit(xs, ys, deg, lambda = 0) {
    const n = deg + 1, A = Array.from({ length: n }, () => new Float64Array(n + 1));
    for (let k = 0; k < xs.length; k++) {
      const t = 2 * xs[k] - 1, p = new Float64Array(n); p[0] = 1; for (let j = 1; j < n; j++) p[j] = p[j - 1] * t;
      for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += p[i] * p[j]; A[i][n] += p[i] * ys[k]; }
    }
    for (let i = 1; i < n; i++) A[i][i] += lambda * xs.length;
    for (let i = 0; i < n; i++) A[i][i] += 1e-10;
    for (let c = 0; c < n; c++) {
      let piv = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      [A[c], A[piv]] = [A[piv], A[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const m = A[r][c] / A[c][c]; for (let j = c; j <= n; j++) A[r][j] -= m * A[c][j]; }
    }
    const w = Array.from({ length: n }, (_, i) => A[i][n] / A[i][i]);
    const fn = x => { const t = 2 * x - 1; let s = 0; for (let j = n - 1; j >= 0; j--) s = s * t + w[j]; return s; };
    fn.w = w; return fn;
  }

  const mse = (fn, xs, ys) => xs.reduce((s, x, i) => s + (fn(x) - ys[i]) ** 2, 0) / Math.max(1, xs.length);
  const $ = id => document.getElementById(id);
  const fmt = (v, d = 3) => (Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-3 && v !== 0)) ? v.toExponential(2) : v.toFixed(d);

  // Lie un curseur à son affichage <output> et à un callback
  function slider(id, cb, show = v => v) {
    const el = $(id), out = el.parentElement.querySelector('output');
    const upd = () => { if (out) out.textContent = show(+el.value); cb(+el.value); };
    el.addEventListener('input', upd); upd(); return el;
  }

  // Position du pointeur en coordonnées logiques du canvas
  function pointer(c, ev) {
    const r = c.cv.getBoundingClientRect();
    return [(ev.clientX - r.left) * c.w / r.width, (ev.clientY - r.top) * c.h / r.height];
  }

  return { colors, canvas, frame, clear, axes, dot, curve, lineChart, rng, polyfit, mse, $, fmt, slider, pointer };
})();
