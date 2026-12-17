// QCM : correction locale, sans serveur
(() => {
  const form = document.getElementById('quiz'), qs = () => [...form.querySelectorAll('.quiz-q')];
  const visible = () => qs().filter(q => !q.hidden);
  document.getElementById('qcheck').onclick = () => {
    let ok = 0, n = 0;
    for (const q of visible()) {
      n++; q.classList.add('done');
      const a = q.dataset.a, picked = q.querySelector('input:checked');
      q.querySelectorAll('label').forEach((l, j) => {
        l.classList.toggle('right', String(j) === a);
        l.classList.toggle('wrong', picked && picked.value === String(j) && String(j) !== a);
      });
      if (picked && picked.value === a) ok++;
    }
    document.getElementById('qscore').textContent = `Score : ${ok} / ${n}`;
  };
  document.getElementById('qreset').onclick = () => {
    form.reset(); qs().forEach(q => { q.classList.remove('done'); q.querySelectorAll('label').forEach(l => l.className = ''); });
    document.getElementById('qscore').textContent = '';
  };
  document.getElementById('qf').onchange = e => {
    qs().forEach(q => { q.hidden = !!e.target.value && q.dataset.ch !== e.target.value; });
    document.getElementById('qreset').click();
  };
  document.getElementById('qshuffle').onclick = () => {
    const arr = qs();
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    arr.forEach(q => form.appendChild(q));
  };
})();
