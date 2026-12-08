'use strict';
/* Service worker: salva tutti i file del sito per giocare anche senza rete.
   VERSION e FILES li scrive tools/pwa.mjs: non modificarli a mano. */

const VERSION = '07978dfb60';
const FILES = [
  './',
  'casovani.html',
  'cisla.html',
  'co-je-to.html',
  'cteni.html',
  'den-v-praze.html',
  'dvojice.html',
  'hnizda.html',
  'hodiny.html',
  'index.html',
  'kalendar.html',
  'kde-kam.html',
  'kolo-pismen.html',
  'krizovky.html',
  'kviz.html',
  'manifest.webmanifest',
  'minuly-cas.html',
  'osmismerka.html',
  'pet-pismen.html',
  'poslech.html',
  'prislovi.html',
  'protiklady.html',
  'retez-slov.html',
  'rodina.html',
  'rozumeni.html',
  'sedm-padu.html',
  'sedmikraska.html',
  'sklonovani.html',
  'slovni-ping-pong.html',
  'slovo-ze-slova.html',
  'slovosled.html',
  'smik.html',
  'souboj-slov.html',
  'ten-ta-to.html',
  'vid.html',
  'vidove-pary.html',
  'ypsilon.html',
  'zajmena.html',
  'shared/core.css',
  'shared/core.js',
  'shared/fonts.css',
  'shared/lex.js',
  'shared/punti.js',
  'shared/sounds.js',
  'shared/themes.css',
  'shared/ui.css',
  'shared/voce.js',
  'shared/fonts/baloo2-latin-ext.woff2',
  'shared/fonts/baloo2-latin.woff2',
  'shared/fonts/nunito-cyrillic-ext.woff2',
  'shared/fonts/nunito-cyrillic.woff2',
  'shared/fonts/nunito-latin-ext.woff2',
  'shared/fonts/nunito-latin.woff2',
  'data/casovani.js',
  'data/cisla.js',
  'data/co-je-to.js',
  'data/cteni-slova.js',
  'data/cteni.js',
  'data/den-v-praze.js',
  'data/dvojice.js',
  'data/hnizda.js',
  'data/hodiny.js',
  'data/kalendar.js',
  'data/kde-kam.js',
  'data/kolo-pismen.js',
  'data/krizovky.js',
  'data/kviz.js',
  'data/minuly-cas.js',
  'data/osmismerka.js',
  'data/pet-pismen.js',
  'data/poslech.js',
  'data/prislovi.js',
  'data/protiklady.js',
  'data/retez-slov.js',
  'data/rodina-ct.js',
  'data/rodina-pa.js',
  'data/rodina-po.js',
  'data/rodina-so.js',
  'data/rodina-st.js',
  'data/rodina-tyden.js',
  'data/rodina-ut.js',
  'data/rodina.js',
  'data/rozumeni.js',
  'data/sedm-padu.js',
  'data/sedmikraska.js',
  'data/sklonovani.js',
  'data/slova.js',
  'data/slovni-ping-pong-vere.js',
  'data/slovni-ping-pong.js',
  'data/slovnik.js',
  'data/slovo-ze-slova.js',
  'data/slovosled.js',
  'data/smik.js',
  'data/souboj-slov.js',
  'data/ten-ta-to.js',
  'data/vid.js',
  'data/vidove-pary.js',
  'data/ypsilon.js',
  'data/zajmena.js',
  'icons/apple-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon.svg',
  'icons/maskable-512.png',
  'icons/maskable.svg',
  'icons/og.png'
];
const CACHE = 'cestina-' + VERSION;

self.addEventListener('install', e => {
  /* cache: 'reload' prende i file dalla rete, non dalla memoria del browser (GitHub la tiene 10 minuti):
     senza, Safari salvava di nuovo le pagine vecchie. */
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('cestina-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Prima la copia salvata (veloce e offline); se manca, la rete. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') return c.match('index.html');
      throw err;
    }
  }));
});
