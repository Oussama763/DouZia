// DouZia — script commun : thème, mode hors ligne
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme');
  if (btn) btn.addEventListener('click', function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    document.dispatchEvent(new Event('themechange'));
  });

  // Service worker : met le site en cache pour la consultation hors ligne
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var swUrl = document.querySelector('link[rel=manifest]').href.replace('manifest.webmanifest', 'sw.js');
    navigator.serviceWorker.register(swUrl).catch(function () {});
  }
  var bar = document.getElementById('offline');
  function net() { if (bar) bar.hidden = navigator.onLine; }
  addEventListener('online', net); addEventListener('offline', net); net();
})();
