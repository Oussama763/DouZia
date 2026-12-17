// Perceptron (PLA) et Pocket sur des données 2D
(() => {
  const c = ML.canvas('cv', 560, 420), f = ML.frame(c, -1, 1, -1, 1, 10);
  const R = ML.rng(7);
  let pts = [], w = [0, 0, 0], best = null, bestErr = Infinity, iter = 0, timer = null, target = null;
  let noise = 0, n = 40, cls = 1;

  const pred = (w, p) => Math.sign(w[0] + w[1] * p[0] + w[2] * p[1]) || -1;
  const errors = w => pts.filter(p => pred(w, p) !== p[2]).length;

  function gen() {
    stop();
    const a = R() * Math.PI * 2, b = (R() - .5) * .6;
    target = [b, Math.cos(a), Math.sin(a)];
    pts = Array.from({ length: n }, () => {
      const p = [R() * 2 - 1, R() * 2 - 1]; let y = pred(target, p);
      if (R() < noise) y = -y;
      return [p[0], p[1], y];
    });
    reset();
  }
  function reset() { stop(); w = [0, 0, 0]; best = w.slice(); bestErr = errors(w); iter = 0; draw(); }

  function step() {
    const wrong = pts.filter(p => pred(w, p) !== p[2]);
    if (!wrong.length) { stop(); draw('Convergé : toutes les données sont bien classées.'); return false; }
    const p = wrong[R.int(wrong.length)];
    w = [w[0] + p[2], w[1] + p[2] * p[0], w[2] + p[2] * p[1]];
    iter++;
    const e = errors(w); if (e < bestErr) { bestErr = e; best = w.slice(); }
    draw(null, p);
    if (iter >= 2000) { stop(); draw('Arrêt après 2000 itérations : données probablement non séparables.'); return false; }
    return true;
  }
  function run() { if (timer) return stop(); ML.$('run').textContent = 'Pause'; timer = setInterval(() => { if (!step()) stop(); }, +ML.$('speed').value); }
  function stop() { clearInterval(timer); timer = null; const b = ML.$('run'); if (b) b.textContent = 'Lancer'; }

  function line(wv, col, dash, width = 2.5) {
    const ctx = c.ctx; if (!wv[1] && !wv[2]) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = width; ctx.setLineDash(dash || []); ctx.beginPath();
    if (Math.abs(wv[2]) > Math.abs(wv[1])) {
      const y = x => -(wv[0] + wv[1] * x) / wv[2];
      ctx.moveTo(f.sx(-1), f.sy(y(-1))); ctx.lineTo(f.sx(1), f.sy(y(1)));
    } else {
      const x = y => -(wv[0] + wv[2] * y) / wv[1];
      ctx.moveTo(f.sx(x(-1)), f.sy(-1)); ctx.lineTo(f.sx(x(1)), f.sy(1));
    }
    ctx.stroke(); ctx.restore();
  }

  function draw(msg, hi) {
    const k = ML.colors(), ctx = c.ctx; ML.clear(c);
    // régions de décision
    const usePocket = ML.$('pocket').checked, wd = usePocket ? best : w;
    if (wd[1] || wd[2]) {
      const s = 14;
      for (let px = f.pad; px < c.w - f.pad; px += s) for (let py = f.pad; py < c.h - f.pad; py += s) {
        ctx.fillStyle = pred(wd, [f.ix(px + s / 2), f.iy(py + s / 2)]) > 0 ? k.c[0] : k.c[1];
        ctx.globalAlpha = .08; ctx.fillRect(px, py, s, s);
      }
      ctx.globalAlpha = 1;
    }
    ML.axes(c, f);
    if (ML.$('showTarget').checked && target) line(target, k.muted, [6, 5], 1.5);
    if (usePocket) line(w, k.muted, [2, 3], 1.5);
    line(wd, k.ink);
    for (const p of pts) {
      const bad = pred(wd, p) !== p[2];
      ML.dot(c, f.sx(p[0]), f.sy(p[1]), p[2] > 0 ? k.c[0] : k.c[1], bad ? 7 : 5, p[2] > 0 ? 'o' : 's');
    }
    if (hi) { ctx.strokeStyle = k.acc; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.sx(hi[0]), f.sy(hi[1]), 11, 0, 7); ctx.stroke(); }
    ML.$('it').textContent = iter;
    ML.$('err').textContent = `${errors(w)} / ${pts.length}`;
    ML.$('perr').textContent = `${bestErr} / ${pts.length}`;
    ML.$('wv').textContent = `(${w.map(v => v.toFixed(2)).join(', ')})`;
    ML.$('msg').textContent = msg || '';
  }

  c.cv.addEventListener('pointerdown', ev => {
    const [px, py] = ML.pointer(c, ev);
    const y = ev.shiftKey || ev.button === 2 ? -cls : cls;
    pts.push([f.ix(px), f.iy(py), y]); target = null; bestErr = errors(best); draw();
  });
  c.cv.addEventListener('contextmenu', e => e.preventDefault());
  ML.$('cls').addEventListener('change', e => { cls = +e.target.value; });
  ML.$('gen').onclick = gen; ML.$('reset').onclick = reset; ML.$('step').onclick = () => { stop(); step(); };
  ML.$('run').onclick = run;
  ML.$('clear').onclick = () => { pts = []; target = null; reset(); };
  ML.$('pocket').onchange = () => draw(); ML.$('showTarget').onchange = () => draw();
  ML.slider('noise', v => { noise = v / 100; }, v => v + ' %');
  ML.slider('npts', v => { n = v; });
  ML.slider('speed', () => { if (timer) { stop(); run(); } }, v => v + ' ms');
  document.addEventListener('themechange', () => draw());
  gen();
})();
