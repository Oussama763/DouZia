// Service worker généré par _build/build.py — ne pas modifier à la main.
// Stratégie : tout le site est mis en cache à la première visite ;
// ensuite chaque page s'affiche depuis le cache (instantané, même hors ligne)
// et se met à jour en arrière-plan quand le réseau est disponible.
const CACHE = 'douzia-45a04c545b';
const FILES = [
 "./",
 "index.html",
 "cours/index.html",
 "cours/chapitre-1.html",
 "cours/chapitre-2.html",
 "cours/chapitre-3.html",
 "cours/chapitre-4.html",
 "cours/chapitre-5.html",
 "cours/chapitre-6.html",
 "cours/chapitre-7.html",
 "cours/synthese.html",
 "modeles/index.html",
 "modeles/perceptron.html",
 "modeles/regression.html",
 "modeles/descente-gradient.html",
 "modeles/regularisation.html",
 "modeles/svm-noyaux.html",
 "modeles/knn-arbres.html",
 "modeles/reseaux-neurones.html",
 "simulations/index.html",
 "simulations/perceptron.html",
 "simulations/regression-polynomiale.html",
 "simulations/biais-variance.html",
 "simulations/validation-croisee.html",
 "simulations/dimension-vc.html",
 "simulations/complexite-echantillon.html",
 "simulations/descente-gradient.html",
 "simulations/knn.html",
 "simulations/kmeans.html",
 "exercices/index.html",
 "exercices/theorie.html",
 "exercices/modeles.html",
 "qcm/index.html",
 "formulaire/index.html",
 "ressources/index.html",
 "glossaire/index.html",
 "a-propos/index.html",
 "404.html",
 "assets/css/style.css",
 "assets/img/icon.svg",
 "assets/js/main.js",
 "assets/js/qcm.js",
 "assets/js/sims/biais-variance.js",
 "assets/js/sims/common.js",
 "assets/js/sims/complexite.js",
 "assets/js/sims/dimension-vc.js",
 "assets/js/sims/gradient.js",
 "assets/js/sims/kmeans.js",
 "assets/js/sims/knn.js",
 "assets/js/sims/perceptron.js",
 "assets/js/sims/regression.js",
 "assets/js/sims/validation-croisee.js",
 "assets/katex/LICENSE.txt",
 "assets/katex/katex.min.css",
 "manifest.webmanifest"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('douzia-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || (await cache.match('404.html')) || new Response('Hors ligne', { status: 503 });
  }));
});
