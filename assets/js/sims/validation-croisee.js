// Validation croisée k-fold pour choisir le degré d'un polynôme
(() => {
  const c = ML.canvas('cv', 560, 360), bar = ML.canvas('folds', 560, 120), g = ML.canvas('cv2', 640, 260);
  const f = ML.frame(c, 0, 1, -1.8, 1.8, 14);
  const target = x => Math.sin(2 * Math.PI * x);
  let m = 30, k = 5, deg = 3, it = 0, seed = 5, sigma = .3, X = [], Y = [], fold = [], test = { x: [], y: [] };

  function data() {
    const R = ML.rng(seed); X = []; Y = [];
    for (let i = 0; i < m; i++) { const t = R(); X.push(t); Y.push(target(t) + sigma * R.gauss()); }
    const idx = R.shuffle([...Array(m).keys()]); fold = new Array(m);
    idx.forEach((p, j) => { fold[p] = j % k; });
    const T = ML.rng(999); test = { x: [], y: [] };
    for (let i = 0; i < 400; i++) { const t = T(); test.x.push(t); test.y.push(target(t) + sigma * T.gauss()); }
    it = 0;
  }
  const split = i => {
    const a = { x: [], y: [] }, b = { x: [], y: [] };
    for (let j = 0; j < m; j++) (fold[j] === i ? b : a).x.push(X[j]), (fold[j] === i ? b : a).y.push(Y[j]);
    return [a, b];
  };
  function cvError(d) {
    let s = 0;
    for (let i = 0; i < k; i++) { const [a, b] = split(i); s += ML.mse(ML.polyfit(a.x, a.y, d), b.x, b.y); }
    return s / k;
  }

  function draw() {
    const K = ML.colors(); ML.clear(c); ML.axes(c, f);
    ML.curve(c, f, target, K.muted, 1.5);
    const [a, b] = split(it), h = ML.polyfit(a.x, a.y, deg);
    ML.curve(c, f, h, K.c[1], 2.5);
    for (let j = 0; j < m; j++) {
      const isVal = fold[j] === it;
      ML.dot(c, f.sx(X[j]), f.sy(Y[j]), isVal ? K.c[2] : K.c[0], isVal ? 6 : 4.5, isVal ? 't' : 'o');
    }
    // bandeau des folds : une ligne par itération
    ML.clear(bar); const ctx = bar.ctx, cw = (bar.w - 90) / m, rh = Math.min(20, (bar.h - 6) / k);
    ctx.font = '11px system-ui,sans-serif'; ctx.textBaseline = 'middle';
    const order = [...Array(m).keys()].sort((p, q) => fold[p] - fold[q]);
    for (let i = 0; i < k; i++) {
      ctx.fillStyle = i === it ? K.ink : K.muted; ctx.fillText(`itération ${i + 1}`, 0, 3 + i * rh + rh / 2);
      order.forEach((p, j) => {
        ctx.fillStyle = fold[p] === i ? K.c[2] : K.c[0]; ctx.globalAlpha = i === it ? 1 : .35;
        ctx.fillRect(86 + j * cw, 3 + i * rh, Math.max(1, cw - 1), rh - 3);
      });
      ctx.globalAlpha = 1;
    }
    const e = ML.mse(h, b.x, b.y);
    ML.$('itn').textContent = `${it + 1} / ${k}`; ML.$('efold').textContent = ML.fmt(e);
    const S = { cv: [], te: [], tr: [] }; let best = 0, bv = Infinity;
    for (let d = 0; d <= 10; d++) {
      const v = cvError(d), hf = ML.polyfit(X, Y, d);
      S.cv.push([d, v]); S.te.push([d, ML.mse(hf, test.x, test.y)]); S.tr.push([d, ML.mse(hf, X, Y)]);
      if (v < bv) { bv = v; best = d; }
    }
    ML.$('ecv').textContent = ML.fmt(S.cv[deg][1]); ML.$('best').textContent = best;
    ML.$('etest').textContent = ML.fmt(S.te[best][1]);
    ML.lineChart(g, [
      { name: `Erreur CV (${k}-fold)`, color: K.c[2], pts: S.cv },
      { name: 'Vraie erreur (test)', color: K.ink, pts: S.te, dash: [5, 4] },
      { name: 'Erreur entraînement', color: K.c[0], pts: S.tr },
    ], { xlabel: 'degré', ylabel: 'erreur quadratique (log)', x0: 0, x1: 10, logy: true, logmax: 1, xticks: [0, 2, 4, 6, 8, 10], vline: best });
  }

  data();
  ML.slider('deg', v => { deg = v; draw(); });
  ML.slider('k', v => { k = Math.min(v, m); data(); draw(); }, v => v === m ? v + ' (LOO)' : v);
  ML.slider('m', v => { m = v; const kk = ML.$('k'); kk.max = Math.min(30, m); if (k > m) k = m; data(); draw(); });
  ML.$('next').onclick = () => { it = (it + 1) % k; draw(); };
  ML.$('new').onclick = () => { seed++; data(); draw(); };
  document.addEventListener('themechange', draw);
  draw();
})();
