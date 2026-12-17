// Calculateur de complexité d'échantillon + expérience de Hoeffding
(() => {
  const g = ML.canvas('cv', 560, 300), h = ML.canvas('cv2', 560, 300);
  const val = id => +ML.$(id).value;
  const ceil = Math.ceil, ln = Math.log;

  function calc() {
    const eps = val('eps'), del = val('del'), H = Math.pow(10, val('H')), d = val('d');
    const pac = ceil(ln(H / del) / eps);
    const cu = ceil(ln(2 * H / del) / (2 * eps * eps));
    const apac = ceil(2 * ln(2 * H / del) / (eps * eps));
    const vcA = ceil((d + ln(1 / del)) / (eps * eps));
    const vcP = ceil((d * ln(1 / eps) + ln(1 / del)) / eps);
    const valid = ceil(ln(2 / del) / (2 * eps * eps));
    const out = [
      ['PAC, H finie (réalisable)', 'ln(|H|/δ) / ε', pac],
      ['Convergence uniforme, H finie', 'ln(2|H|/δ) / (2ε²)', cu],
      ['APAC, H finie (agnostique)', '2 ln(2|H|/δ) / ε²', apac],
      ['APAC, d_VC = d (ordre de grandeur, C = 1)', '(d + ln(1/δ)) / ε²', vcA],
      ['PAC, d_VC = d (ordre de grandeur, C = 1)', '(d ln(1/ε) + ln(1/δ)) / ε', vcP],
      ['Taille de l\'ensemble de validation (1 modèle)', 'ln(2/δ) / (2ε²)', valid],
    ];
    ML.$('res').innerHTML = out.map(r => `<tr><td>${r[0]}</td><td><code>${r[1]}</code></td><td style="text-align:right"><b>${r[2].toLocaleString('fr-FR')}</b></td></tr>`).join('');
    // m en fonction de ε
    const K = ML.colors(), S = { p: [], a: [] };
    for (let e = .02; e <= .3001; e += .01) {
      S.p.push([e, ln(H / del) / e]); S.a.push([e, 2 * ln(2 * H / del) / (e * e)]);
    }
    ML.lineChart(g, [
      { name: 'APAC (∝ 1/ε²)', color: K.c[1], pts: S.a, markers: false },
      { name: 'PAC (∝ 1/ε)', color: K.c[0], pts: S.p, markers: false },
    ], { xlabel: 'précision ε', ylabel: 'm nécessaire', x0: .02, x1: .3, y1: Math.max(...S.p.map(p => p[1])) * 6, xticks: [.02, .1, .2, .3], vline: eps });
  }

  // Hoeffding : N répétitions de m tirages de Bernoulli(p)
  function hoeff() {
    const m = val('hm'), p = val('hp'), eps = val('heps'), N = 2000, R = ML.rng(Date.now() % 1e9);
    const means = new Float64Array(N); let out = 0;
    for (let r = 0; r < N; r++) {
      let s = 0; for (let i = 0; i < m; i++) s += R() < p ? 1 : 0;
      means[r] = s / m; if (Math.abs(means[r] - p) > eps) out++;
    }
    const bound = Math.min(1, 2 * Math.exp(-2 * m * eps * eps));
    ML.$('hobs').textContent = (out / N).toFixed(3); ML.$('hbound').textContent = bound.toFixed(3);
    // histogramme
    const K = ML.colors(), ctx = h.ctx; ML.clear(h);
    const f = ML.frame(h, 0, 1, 0, 1, 30), bins = 40, cnt = new Array(bins).fill(0);
    for (const v of means) cnt[Math.min(bins - 1, Math.floor(v * bins))]++;
    const mx = Math.max(...cnt);
    ML.axes(h, f, { xlabel: 'moyenne empirique (1/m) Σ θᵢ', ticks: { x: [0, .25, .5, .75, 1] } });
    const bw = (h.w - 60) / bins;
    cnt.forEach((n, i) => {
      const x = i / bins, mid = x + .5 / bins;
      ctx.fillStyle = Math.abs(mid - p) > eps ? K.c[1] : K.c[0];
      const top = f.sy(n / mx * .95);
      ctx.fillRect(f.sx(x) + 1, top, bw - 2, f.sy(0) - top);
    });
    ctx.strokeStyle = K.ink; ctx.setLineDash([4, 4]);
    for (const x of [p - eps, p + eps]) { ctx.beginPath(); ctx.moveTo(f.sx(x), f.pad); ctx.lineTo(f.sx(x), h.h - f.pad); ctx.stroke(); }
    ctx.setLineDash([]); ctx.fillStyle = K.ink; ctx.font = '12px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('μ = p', f.sx(p), f.pad - 6);
  }

  ['eps', 'del', 'H', 'd'].forEach(id => ML.slider(id, calc, v => id === 'H' ? '10^' + v : v));
  ['hm', 'hp', 'heps'].forEach(id => ML.slider(id, hoeff));
  ML.$('hrun').onclick = hoeff;
  document.addEventListener('themechange', () => { calc(); hoeff(); });
})();
