// Régression polynomiale : surapprentissage, validation, régularisation ridge
(() => {
  const c = ML.canvas('cv', 560, 380), g = ML.canvas('cv2', 420, 300);
  const f = ML.frame(c, 0, 1, -1.8, 1.8, 14);
  const target = x => Math.sin(2 * Math.PI * x);
  let seed = 3, m = 15, sigma = .25, deg = 3, logLam = -12, tr = { x: [], y: [] }, va = { x: [], y: [] };

  function data() {
    const R = ML.rng(seed);
    const mk = k => { const x = [], y = []; for (let i = 0; i < k; i++) { const t = R(); x.push(t); y.push(target(t) + sigma * R.gauss()); } return { x, y }; };
    tr = mk(m); va = mk(100);
  }
  const lam = () => logLam <= -12 ? 0 : Math.pow(10, logLam);

  function draw() {
    const k = ML.colors(); ML.clear(c); ML.axes(c, f);
    ML.curve(c, f, target, k.muted, 1.5, .8);
    if (ML.$('showVal').checked) for (let i = 0; i < va.x.length; i++) ML.dot(c, f.sx(va.x[i]), f.sy(va.y[i]), k.c[2], 2.5);
    const h = ML.polyfit(tr.x, tr.y, deg, lam());
    ML.curve(c, f, h, k.c[1], 2.5);
    for (let i = 0; i < tr.x.length; i++) ML.dot(c, f.sx(tr.x[i]), f.sy(tr.y[i]), k.c[0], 5);
    const eTr = ML.mse(h, tr.x, tr.y), eVa = ML.mse(h, va.x, va.y);
    ML.$('etr').textContent = ML.fmt(eTr); ML.$('eva').textContent = ML.fmt(eVa);
    ML.$('gap').textContent = ML.fmt(eVa - eTr);
    ML.$('norm').textContent = ML.fmt(Math.sqrt(h.w.reduce((s, v) => s + v * v, 0)), 1);
    // courbe erreur vs degré
    const pts = { tr: [], va: [] }; let best = 0, bv = Infinity;
    for (let d = 0; d <= 20; d++) {
      const hd = ML.polyfit(tr.x, tr.y, d, lam());
      const a = ML.mse(hd, tr.x, tr.y), b = ML.mse(hd, va.x, va.y);
      pts.tr.push([d, a]); pts.va.push([d, b]); if (b < bv) { bv = b; best = d; }
    }
    ML.lineChart(g, [
      { name: 'Erreur de validation', color: k.c[2], pts: pts.va },
      { name: "Erreur d'entraînement", color: k.c[0], pts: pts.tr },
    ], { xlabel: 'degré du polynôme', ylabel: 'erreur quadratique (log)', x0: 0, x1: 20, logy: true, logmax: 1, xticks: [0, 4, 8, 12, 16, 20], vline: deg });
    ML.$('best').textContent = best;
    let verdict = 'bon compromis';
    if (deg < best && eTr > sigma * sigma * 1.6) verdict = 'sous-apprentissage (biais élevé)';
    else if (eVa > bv * 1.5 && deg > best) verdict = 'surapprentissage (variance élevée)';
    ML.$('verdict').textContent = verdict;
  }

  data();
  ML.slider('deg', v => { deg = v; draw(); });
  ML.slider('m', v => { m = v; data(); draw(); });
  ML.slider('sig', v => { sigma = v / 100; data(); draw(); }, v => (v / 100).toFixed(2));
  ML.slider('lam', v => { logLam = v; draw(); }, v => v <= -12 ? '0' : '1e' + v);
  ML.$('new').onclick = () => { seed++; data(); draw(); };
  ML.$('showVal').onchange = draw;
  document.addEventListener('themechange', draw);
  draw();
})();
