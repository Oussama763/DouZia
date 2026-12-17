// k plus proches voisins : régions de décision en fonction de k et de la distance
(() => {
  const c = ML.canvas('cv', 560, 420), f = ML.frame(c, 0, 1, 0, 1, 6);
  let pts = [], k = 5, metric = 'l2', cls = 0, seed = 2, nc = 3, timer = null;

  function gen() {
    const R = ML.rng(seed), centers = Array.from({ length: nc }, () => [.2 + .6 * R(), .2 + .6 * R()]);
    pts = [];
    for (let i = 0; i < 90; i++) {
      const y = i % nc, s = .13;
      pts.push([Math.min(.98, Math.max(.02, centers[y][0] + s * R.gauss())), Math.min(.98, Math.max(.02, centers[y][1] + s * R.gauss())), y]);
    }
  }
  const dist = (a, b) => metric === 'l1' ? Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])
    : metric === 'linf' ? Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) : Math.hypot(a[0] - b[0], a[1] - b[1]);
  function predict(q, exclude = -1) {
    const d = pts.map((p, i) => [i === exclude ? Infinity : dist(p, q), p[2]]).sort((a, b) => a[0] - b[0]).slice(0, k);
    const votes = new Array(nc).fill(0); d.forEach(([dd, y], r) => { votes[y] += 1 + 1e-6 * (k - r); });
    return votes.indexOf(Math.max(...votes));
  }

  function draw() {
    clearTimeout(timer);
    const K = ML.colors(), ctx = c.ctx; ML.clear(c);
    const s = pts.length > 150 ? 10 : 7;
    if (pts.length) for (let px = 0; px < c.w; px += s) for (let py = 0; py < c.h; py += s) {
      ctx.fillStyle = K.c[predict([f.ix(px + s / 2), f.iy(py + s / 2)])]; ctx.globalAlpha = .17; ctx.fillRect(px, py, s, s);
    }
    ctx.globalAlpha = 1;
    pts.forEach(p => ML.dot(c, f.sx(p[0]), f.sy(p[1]), K.c[p[2]], 5, 'ost'[p[2]]));
    // erreur leave-one-out
    let loo = 0; pts.forEach((p, i) => { if (predict(p, i) !== p[2]) loo++; });
    let tr = 0; pts.forEach(p => { if (predict(p) !== p[2]) tr++; });
    ML.$('loo').textContent = pts.length ? (loo / pts.length * 100).toFixed(1) + ' %' : '—';
    ML.$('tr').textContent = pts.length ? (tr / pts.length * 100).toFixed(1) + ' %' : '—';
  }
  c.cv.addEventListener('pointerdown', ev => {
    const [px, py] = ML.pointer(c, ev); pts.push([f.ix(px), f.iy(py), cls]); draw();
  });
  ML.slider('k', v => { k = v; draw(); });
  ML.$('metric').onchange = e => { metric = e.target.value; draw(); };
  ML.$('cls').onchange = e => { cls = +e.target.value; };
  ML.$('gen').onclick = () => { seed++; gen(); draw(); };
  ML.$('clear').onclick = () => { pts = []; draw(); };
  document.addEventListener('themechange', draw);
  gen(); draw();
})();
