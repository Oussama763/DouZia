// Descente de gradient sur des fonctions 2D : pas, momentum, gradient bruité (SGD)
(() => {
  const c = ML.canvas('cv', 520, 420), g = ML.canvas('cv2', 420, 260);
  const FUNCS = {
    bowl: { name: 'Quadratique bien conditionnée', f: (x, y) => x * x + y * y, g: (x, y) => [2 * x, 2 * y], box: [-3, 3, -3, 3], start: [-2.5, 2.2], fmin: 0 },
    ill: { name: 'Quadratique mal conditionnée', f: (x, y) => .5 * x * x + 10 * y * y, g: (x, y) => [x, 20 * y], box: [-3, 3, -3, 3], start: [-2.7, 1.5], fmin: 0 },
    rosen: { name: 'Rosenbrock', f: (x, y) => (1 - x) ** 2 + 10 * (y - x * x) ** 2, g: (x, y) => [-2 * (1 - x) - 40 * x * (y - x * x), 20 * (y - x * x)], box: [-2, 2, -1, 3], start: [-1.5, 2.5], fmin: 0 },
    multi: { name: 'Plusieurs minima locaux', f: (x, y) => .1 * (x * x + y * y) - Math.cos(1.6 * x) * Math.cos(1.6 * y), g: (x, y) => [.2 * x + 1.6 * Math.sin(1.6 * x) * Math.cos(1.6 * y), .2 * y + 1.6 * Math.cos(1.6 * x) * Math.sin(1.6 * y)], box: [-4, 4, -4, 4], start: [3.2, 2.8], fmin: -1 },
  };
  let F = FUNCS.bowl, eta = .1, beta = 0, noise = 0, path = [], vel = [0, 0], timer = null, bg = null;
  let f = ML.frame(c, ...F.box, 4);
  const R = ML.rng(11);

  function background() {
    // carte de niveaux (log de f) mise en cache dans un canvas hors écran
    const K = ML.colors(), off = document.createElement('canvas'); off.width = c.w; off.height = c.h;
    const o = off.getContext('2d'), img = o.createImageData(c.w, c.h);
    const vals = new Float64Array(c.w * c.h); let lo = Infinity, hi = -Infinity;
    for (let py = 0; py < c.h; py++) for (let px = 0; px < c.w; px++) {
      const v = Math.log(1 + F.f(f.ix(px), f.iy(py)) - F.fmin); vals[py * c.w + px] = v;
      if (v < lo) lo = v; if (v > hi) hi = v;
    }
    const dark = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    const lo3 = dark ? [18, 22, 20] : [251, 250, 247], hi3 = dark ? [60, 150, 132] : [70, 140, 122];
    for (let i = 0; i < vals.length; i++) {
      const t = Math.pow((vals[i] - lo) / (hi - lo), .8), band = Math.floor(t * 16) % 2 ? .06 : 0;
      for (let ch = 0; ch < 3; ch++) img.data[4 * i + ch] = lo3[ch] + (hi3[ch] - lo3[ch]) * Math.min(1, t * .75 + band);
      img.data[4 * i + 3] = 255;
    }
    o.putImageData(img, 0, 0); bg = off;
  }

  function reset(start) {
    stop(); path = [start || F.start.slice()]; vel = [0, 0]; draw();
  }
  function step() {
    const [x, y] = path[path.length - 1];
    let [gx, gy] = F.g(x, y);
    if (noise) { gx += noise * R.gauss() * (1 + Math.abs(gx)) ; gy += noise * R.gauss() * (1 + Math.abs(gy)); }
    vel = [beta * vel[0] - eta * gx, beta * vel[1] - eta * gy];
    const nx = x + vel[0], ny = y + vel[1];
    if (!isFinite(nx) || Math.abs(nx) > 1e6 || Math.abs(ny) > 1e6) { stop(); ML.$('msg').textContent = 'Divergence : le pas η est trop grand.'; return false; }
    path.push([nx, ny]); draw();
    if (Math.hypot(...F.g(nx, ny)) < 1e-4 && !noise) { stop(); ML.$('msg').textContent = `Convergé en ${path.length - 1} itérations.`; return false; }
    if (path.length > 500) { stop(); return false; }
    return true;
  }
  function run() { if (timer) return stop(); ML.$('msg').textContent = ''; ML.$('run').textContent = 'Pause'; timer = setInterval(() => { if (!step()) stop(); }, 40); }
  function stop() { clearInterval(timer); timer = null; const b = ML.$('run'); if (b) b.textContent = 'Lancer'; }

  function draw() {
    const K = ML.colors(), ctx = c.ctx; ML.clear(c);
    if (bg) ctx.drawImage(bg, 0, 0, c.w, c.h);
    ctx.strokeStyle = K.c[1]; ctx.lineWidth = 2; ctx.beginPath();
    path.forEach((p, i) => i ? ctx.lineTo(f.sx(p[0]), f.sy(p[1])) : ctx.moveTo(f.sx(p[0]), f.sy(p[1])));
    ctx.stroke();
    path.forEach((p, i) => ML.dot(c, f.sx(p[0]), f.sy(p[1]), i === path.length - 1 ? K.c[2] : K.c[1], i === path.length - 1 ? 6 : 2.5));
    const p = path[path.length - 1];
    ML.$('it').textContent = path.length - 1;
    ML.$('fv').textContent = ML.fmt(F.f(...p), 4);
    ML.$('pos').textContent = `(${p[0].toFixed(3)}, ${p[1].toFixed(3)})`;
    ML.lineChart(g, [{ name: 'f(w_t) − f*', color: K.c[1], pts: path.map((q, i) => [i, Math.log10(Math.max(1e-8, F.f(...q) - F.fmin))]), markers: false }],
      { xlabel: 'itération t', ylabel: 'log₁₀ (f(w_t) − f*)', x0: 0, x1: Math.max(10, path.length - 1), y0: -8, y1: 3 });
  }

  c.cv.addEventListener('pointerdown', ev => { const [px, py] = ML.pointer(c, ev); reset([f.ix(px), f.iy(py)]); });
  ML.$('fn').onchange = e => { F = FUNCS[e.target.value]; f = ML.frame(c, ...F.box, 4); background(); reset(); };
  ML.slider('eta', v => { eta = Math.pow(10, v); }, v => Math.pow(10, v).toPrecision(2));
  ML.slider('beta', v => { beta = v; }, v => v.toFixed(2));
  ML.slider('noise', v => { noise = v; }, v => v.toFixed(1));
  ML.$('run').onclick = run; ML.$('step').onclick = () => { stop(); step(); }; ML.$('reset').onclick = () => reset();
  document.addEventListener('themechange', () => { background(); draw(); });
  background(); reset();
})();
