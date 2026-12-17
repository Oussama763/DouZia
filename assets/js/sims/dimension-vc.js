// Pulvérisation : énumère les 2^n étiquetages et teste si la classe H peut réaliser chacun
(() => {
  const c = ML.canvas('cv', 560, 360);
  let cls = 'thr', pts = [], sel = -1;
  const MAX = 7;

  const CLASSES = {
    thr: { name: 'Seuils h_a(x) = 1[x < a]', dim: 1, vc: 1 },
    int: { name: 'Intervalles 1[x ∈ [a, b]]', dim: 1, vc: 2 },
    rect: { name: 'Rectangles alignés sur les axes', dim: 2, vc: 4 },
    half: { name: 'Demi-plans (séparateurs linéaires)', dim: 2, vc: 3 },
  };

  // labels : tableau de 0/1 dans l'ordre de pts. Renvoie true si une h ∈ H réalise l'étiquetage.
  function realizable(labels) {
    const n = pts.length;
    if (cls === 'thr' || cls === 'int') {
      const order = [...Array(n).keys()].sort((a, b) => pts[a][0] - pts[b][0]).map(i => labels[i]);
      if (cls === 'thr') { // tous les 1 avant tous les 0
        const firstZero = order.indexOf(0); return firstZero < 0 || !order.slice(firstZero).includes(1);
      }
      const ones = order.map((v, i) => v ? i : -1).filter(i => i >= 0);
      return !ones.length || ones[ones.length - 1] - ones[0] + 1 === ones.length;
    }
    const pos = pts.filter((_, i) => labels[i]), neg = pts.filter((_, i) => !labels[i]);
    if (!pos.length || !neg.length) return true;
    if (cls === 'rect') {
      const x0 = Math.min(...pos.map(p => p[0])), x1 = Math.max(...pos.map(p => p[0]));
      const y0 = Math.min(...pos.map(p => p[1])), y1 = Math.max(...pos.map(p => p[1]));
      return !neg.some(p => p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1);
    }
    // demi-plans : on teste les directions normales à chaque paire de points, légèrement tournées
    const dirs = [[1, 0], [0, 1]];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1];
      for (const e of [-1e-4, 1e-4]) {
        const a = Math.atan2(dx, -dy) + e; dirs.push([Math.cos(a), Math.sin(a)]);
      }
    }
    for (const [u, v] of dirs) for (const s of [1, -1]) {
      const pr = p => s * (u * p[0] + v * p[1]);
      if (Math.min(...pos.map(pr)) > Math.max(...neg.map(pr)) + 1e-9) return true;
    }
    return false;
  }

  function evaluate() {
    const n = pts.length, res = [];
    for (let mask = 0; mask < (1 << n); mask++) {
      const lab = Array.from({ length: n }, (_, i) => (mask >> i) & 1);
      res.push({ lab, ok: realizable(lab) });
    }
    return res;
  }

  function draw() {
    const K = ML.colors(), ctx = c.ctx, info = CLASSES[cls]; ML.clear(c);
    ctx.strokeStyle = K.line; ctx.strokeRect(10, 10, c.w - 20, c.h - 20);
    if (info.dim === 1) { ctx.strokeStyle = K.muted; ctx.beginPath(); ctx.moveTo(20, c.h / 2); ctx.lineTo(c.w - 20, c.h / 2); ctx.stroke(); }
    pts.forEach((p, i) => {
      const x = p[0] * c.w, y = info.dim === 1 ? c.h / 2 : p[1] * c.h;
      ML.dot(c, x, y, i === sel ? K.c[1] : K.ink, 7);
      ctx.fillStyle = K.muted; ctx.font = '12px system-ui'; ctx.fillText(String.fromCharCode(97 + i), x + 9, y - 9);
    });
    const res = evaluate(), ok = res.filter(r => r.ok).length, total = res.length;
    const grid = ML.$('grid'); grid.innerHTML = '';
    for (const r of res) {
      const d = document.createElement('span'); d.className = 'lab ' + (r.ok ? 'yes' : 'no');
      d.title = r.ok ? 'réalisable par H' : 'impossible pour H';
      d.textContent = r.lab.length ? r.lab.join('') : '∅';
      grid.appendChild(d);
    }
    const n = pts.length, shat = ok === total;
    ML.$('count').textContent = `${ok} / ${total}`;
    ML.$('verdict').innerHTML = n === 0 ? 'Ajoutez des points.' : shat
      ? `<b style="color:var(--ok)">Pulvérisé</b> : H réalise les 2<sup>${n}</sup> étiquetages, donc d<sub>VC</sub>(H) ≥ ${n}.`
      : `<b style="color:var(--bad)">Non pulvérisé</b> : ${total - ok} étiquetage(s) impossible(s). Cela ne prouve d<sub>VC</sub> &lt; ${n} que si <em>aucune</em> configuration de ${n} points n'est pulvérisée.`;
    ML.$('vc').textContent = info.vc;
  }

  function preset() {
    const R = ML.rng(Date.now() % 1e6);
    const n = { thr: 1, int: 2, rect: 4, half: 3 }[cls];
    if (cls === 'rect') pts = [[.5, .2], [.8, .5], [.5, .8], [.2, .5]];
    else if (cls === 'half') pts = [[.3, .7], [.7, .7], [.5, .3]];
    else pts = Array.from({ length: n }, (_, i) => [.25 + .5 * i / Math.max(1, n - 1) + (R() - .5) * .05, .5]);
    draw();
  }

  c.cv.addEventListener('pointerdown', ev => {
    const [px, py] = ML.pointer(c, ev), dim = CLASSES[cls].dim;
    const hit = pts.findIndex(p => Math.hypot(p[0] * c.w - px, (dim === 1 ? c.h / 2 : p[1] * c.h) - py) < 12);
    if (hit >= 0) { pts.splice(hit, 1); draw(); return; }
    if (pts.length >= MAX) { ML.$('verdict').textContent = `Maximum ${MAX} points (2^${MAX} = ${1 << MAX} étiquetages).`; return; }
    pts.push([px / c.w, py / c.h]); draw();
  });
  ML.$('cls').onchange = e => { cls = e.target.value; preset(); };
  ML.$('preset').onclick = preset;
  ML.$('clear').onclick = () => { pts = []; draw(); };
  document.addEventListener('themechange', draw);
  preset();
})();
