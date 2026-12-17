// k-means (algorithme de Lloyd) avec initialisation aléatoire ou k-means++
(() => {
  const c = ML.canvas('cv', 560, 420), g = ML.canvas('cv2', 420, 220), f = ML.frame(c, 0, 1, 0, 1, 6);
  let pts = [], cent = [], assign = [], k = 3, seed = 4, hist = [], phase = 'assign', timer = null, R = ML.rng(1);

  function gen() {
    const G = ML.rng(seed), nb = 2 + G.int(4), centers = Array.from({ length: nb }, () => [.15 + .7 * G(), .15 + .7 * G()]);
    pts = Array.from({ length: 220 }, (_, i) => { const m = centers[i % nb], s = .05 + .05 * ((i % nb) / nb); return [m[0] + s * G.gauss(), m[1] + s * G.gauss()]; });
  }
  const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  function init() {
    stop(); R = ML.rng(Date.now() % 1e9);
    if (ML.$('init').value === 'pp') {
      cent = [pts[R.int(pts.length)].slice()];
      while (cent.length < k) {
        const D = pts.map(p => Math.min(...cent.map(cc => d2(p, cc)))), tot = D.reduce((a, b) => a + b, 0);
        let r = R() * tot, i = 0; while ((r -= D[i]) > 0 && i < pts.length - 1) i++;
        cent.push(pts[i].slice());
      }
    } else cent = Array.from({ length: k }, () => pts[R.int(pts.length)].slice());
    assign = pts.map(() => -1); hist = []; phase = 'assign'; draw();
  }
  const inertia = () => pts.reduce((s, p, i) => s + (assign[i] >= 0 ? d2(p, cent[assign[i]]) : 0), 0);
  function step() {
    if (phase === 'assign') {
      const old = assign.join();
      assign = pts.map(p => { let b = 0; cent.forEach((cc, j) => { if (d2(p, cc) < d2(p, cent[b])) b = j; }); return b; });
      hist.push(inertia()); phase = 'update';
      if (old === assign.join()) { stop(); draw(); ML.$('msg').textContent = `Convergé en ${hist.length - 1} itérations.`; return false; }
    } else {
      cent = cent.map((cc, j) => {
        const mem = pts.filter((_, i) => assign[i] === j);
        return mem.length ? [mem.reduce((s, p) => s + p[0], 0) / mem.length, mem.reduce((s, p) => s + p[1], 0) / mem.length] : cc;
      });
      phase = 'assign';
    }
    draw(); return true;
  }
  function run() { if (timer) return stop(); ML.$('msg').textContent = ''; ML.$('run').textContent = 'Pause'; timer = setInterval(() => { if (!step()) stop(); }, 350); }
  function stop() { clearInterval(timer); timer = null; const b = ML.$('run'); if (b) b.textContent = 'Lancer'; }

  function draw() {
    const K = ML.colors(), ctx = c.ctx, pal = [...K.c, K.ink, K.acc2 || K.muted, K.muted]; ML.clear(c);
    pts.forEach((p, i) => ML.dot(c, f.sx(p[0]), f.sy(p[1]), assign[i] >= 0 ? pal[assign[i] % pal.length] : K.muted, 3.5));
    cent.forEach((cc, j) => {
      const x = f.sx(cc[0]), y = f.sy(cc[1]);
      ctx.strokeStyle = K.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 9, y - 9); ctx.lineTo(x + 9, y + 9); ctx.moveTo(x + 9, y - 9); ctx.lineTo(x - 9, y + 9); ctx.stroke();
      ctx.strokeStyle = pal[j % pal.length]; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.stroke();
    });
    ML.$('ph').textContent = phase === 'assign' ? 'affectation des points' : 'mise à jour des centres';
    ML.$('in').textContent = hist.length ? ML.fmt(hist[hist.length - 1], 4) : '—';
    ML.lineChart(g, [{ name: 'Inertie', color: K.c[2], pts: hist.map((v, i) => [i + 1, v]) }], { xlabel: 'itération', ylabel: 'inertie', x0: 1, x1: Math.max(5, hist.length) });
  }

  ML.slider('k', v => { k = v; if (pts.length) init(); });
  ML.$('run').onclick = run; ML.$('step').onclick = () => { stop(); step(); };
  ML.$('reinit').onclick = init; ML.$('init').onchange = init;
  ML.$('gen').onclick = () => { seed++; gen(); init(); };
  document.addEventListener('themechange', draw);
  gen(); init();
})();
