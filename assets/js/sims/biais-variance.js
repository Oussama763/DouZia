// Décomposition biais² + variance + bruit par tirages répétés d'échantillons
(() => {
  const c = ML.canvas('cv', 560, 380), g = ML.canvas('cv2', 420, 300);
  const f = ML.frame(c, 0, 1, -1.8, 1.8, 14);
  const target = x => Math.sin(2 * Math.PI * x);
  const grid = Array.from({ length: 101 }, (_, i) => i / 100);
  let deg = 3, m = 20, K = 40, sigma = .3, lam = 0, seed = 1;

  // Pour un degré donné : K échantillons → K hypothèses, puis biais², variance
  function experiment(d, keep) {
    const R = ML.rng(seed * 1000 + 17), hs = [];
    for (let k = 0; k < K; k++) {
      const x = [], y = [];
      for (let i = 0; i < m; i++) { const t = R(); x.push(t); y.push(target(t) + sigma * R.gauss()); }
      hs.push(ML.polyfit(x, y, d, lam));
    }
    const vals = hs.map(h => grid.map(h));
    const mean = grid.map((_, j) => vals.reduce((s, v) => s + v[j], 0) / K);
    let bias2 = 0, vari = 0;
    grid.forEach((x, j) => {
      bias2 += (mean[j] - target(x)) ** 2;
      vari += vals.reduce((s, v) => s + (v[j] - mean[j]) ** 2, 0) / K;
    });
    bias2 /= grid.length; vari /= grid.length;
    return keep ? { hs, mean, bias2, vari } : { bias2, vari };
  }

  function draw() {
    const k = ML.colors(); ML.clear(c); ML.axes(c, f);
    const r = experiment(deg, true);
    for (const h of r.hs) ML.curve(c, f, h, k.c[1], 1, .18, 120);
    ML.curve(c, f, target, k.ink, 2);
    const ctx = c.ctx; ctx.save(); ctx.strokeStyle = k.c[2]; ctx.lineWidth = 3; ctx.setLineDash([7, 4]); ctx.beginPath();
    grid.forEach((x, j) => j ? ctx.lineTo(f.sx(x), f.sy(r.mean[j])) : ctx.moveTo(f.sx(x), f.sy(r.mean[j])));
    ctx.stroke(); ctx.restore();
    const noise = sigma * sigma;
    ML.$('b2').textContent = ML.fmt(r.bias2); ML.$('va').textContent = ML.fmt(r.vari);
    ML.$('no').textContent = ML.fmt(noise); ML.$('tot').textContent = ML.fmt(r.bias2 + r.vari + noise);
    const S = { b: [], v: [], t: [] };
    for (let d = 0; d <= 10; d++) {
      const e = experiment(d, false);
      S.b.push([d, e.bias2]); S.v.push([d, e.vari]); S.t.push([d, e.bias2 + e.vari + noise]);
    }
    ML.lineChart(g, [
      { name: 'Erreur totale', color: k.ink, pts: S.t },
      { name: 'Biais²', color: k.c[0], pts: S.b },
      { name: 'Variance', color: k.c[1], pts: S.v },
      ...(noise > 0 ? [{ name: 'Bruit σ²', color: k.muted, pts: [[0, noise], [10, noise]], dash: [4, 4], markers: false }] : []),
    ], { xlabel: 'degré du polynôme', ylabel: 'erreur (échelle log)', x0: 0, x1: 10, logy: true, logmax: 1, xticks: [0, 2, 4, 6, 8, 10], vline: deg });
  }

  ML.slider('deg', v => { deg = v; draw(); });
  ML.slider('m', v => { m = v; draw(); });
  ML.slider('K', v => { K = v; draw(); });
  ML.slider('sig', v => { sigma = v / 100; draw(); }, v => (v / 100).toFixed(2));
  ML.slider('lam', v => { lam = v <= -9 ? 0 : Math.pow(10, v); draw(); }, v => v <= -9 ? '0' : '1e' + v);
  ML.$('new').onclick = () => { seed++; draw(); };
  document.addEventListener('themechange', draw);
})();
