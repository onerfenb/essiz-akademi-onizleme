/* Eşsiz Akademi çevrimdışı önbelleği.
 *
 * build_web.py derlemede sürüm karmasını ve dosya listesini (kabuk ve
 * varlıklar) aşağıdaki iki sabite yazar. Kapsam bu dosyanın klasörüdür; alt yol
 * (base-href) için ayrı ayar gerekmez.
 *
 * Güncelleme: yeni sürüm kurulur ama BEKLER (skipWaiting yok); uygulama
 * kapanıp yeniden açılınca etkinleşir, eski önbellek o zaman silinir. Çocuğun
 * ekranı oyun ortasında yenilenmez.
 */
'use strict';

const VERSION = 'd39c28fe8a0a';
const FILES = ["./", ".last_build_id", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/assets/fonts/Baloo2-800.ttf", "assets/assets/fonts/OFL-Baloo2.txt", "assets/assets/pictures/agac.png", "assets/assets/pictures/ahtapot.png", "assets/assets/pictures/anahtar.png", "assets/assets/pictures/asci.png", "assets/assets/pictures/astronot.png", "assets/assets/pictures/ayak.png", "assets/assets/pictures/ayakkabi.png", "assets/assets/pictures/ayi.png", "assets/assets/pictures/bal.png", "assets/assets/pictures/balik.png", "assets/assets/pictures/balina.png", "assets/assets/pictures/ciftci.png", "assets/assets/pictures/cilek.png", "assets/assets/pictures/col.png", "assets/assets/pictures/corap.png", "assets/assets/pictures/deniz.png", "assets/assets/pictures/deve.png", "assets/assets/pictures/doktor.png", "assets/assets/pictures/el.png", "assets/assets/pictures/eldiven.png", "assets/assets/pictures/fare.png", "assets/assets/pictures/goz.png", "assets/assets/pictures/gozluk.png", "assets/assets/pictures/havuc.png", "assets/assets/pictures/inek.png", "assets/assets/pictures/itfaiye.png", "assets/assets/pictures/itfaiyeci.png", "assets/assets/pictures/kedi.png", "assets/assets/pictures/kemik.png", "assets/assets/pictures/kestane.png", "assets/assets/pictures/kirmizi.png", "assets/assets/pictures/kopek.png", "assets/assets/pictures/koyun.png", "assets/assets/pictures/kulak.png", "assets/assets/pictures/kulaklik.png", "assets/assets/pictures/kus.png", "assets/assets/pictures/LICENSE-Apache-2.0.txt", "assets/assets/pictures/limon.png", "assets/assets/pictures/maymun.png", "assets/assets/pictures/mor.png", "assets/assets/pictures/muz.png", "assets/assets/pictures/ot.png", "assets/assets/pictures/palet.png", "assets/assets/pictures/peynir.png", "assets/assets/pictures/pilot.png", "assets/assets/pictures/polis.png", "assets/assets/pictures/polisarabasi.png", "assets/assets/pictures/portakal.png", "assets/assets/pictures/ressam.png", "assets/assets/pictures/roket.png", "assets/assets/pictures/salatalik.png", "assets/assets/pictures/sari.png", "assets/assets/pictures/sincap.png", "assets/assets/pictures/solucan.png", "assets/assets/pictures/stetoskop.png", "assets/assets/pictures/sut.png", "assets/assets/pictures/tamirci.png", "assets/assets/pictures/tava.png", "assets/assets/pictures/tavsan.png", "assets/assets/pictures/tavuk.png", "assets/assets/pictures/traktor.png", "assets/assets/pictures/turuncu.png", "assets/assets/pictures/ucak.png", "assets/assets/pictures/uzum.png", "assets/assets/pictures/yesil.png", "assets/assets/pictures/yumurta.png", "assets/assets/pictures/yun.png", "assets/assets/pictures/yuva.png", "assets/assets/sfx/correct.ogg", "assets/assets/sfx/fill.ogg", "assets/assets/sfx/pick.ogg", "assets/assets/sfx/reveal.ogg", "assets/assets/sfx/round_done.ogg", "assets/assets/sfx/star.ogg", "assets/assets/sfx/sticker.ogg", "assets/assets/sfx/tap.ogg", "assets/assets/sfx/unlock.ogg", "assets/assets/sfx/whoosh.ogg", "assets/assets/sfx/wrong.ogg", "assets/FontManifest.json", "assets/fonts/MaterialIcons-Regular.otf", "assets/NOTICES", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "audio/music/topic_analogy_correct.mp3", "audio/music/topic_analogy_round_done.mp3", "audio/music/topic_attention_correct.mp3", "audio/music/topic_attention_round_done.mp3", "audio/music/topic_code_correct.mp3", "audio/music/topic_code_round_done.mp3", "audio/music/topic_completion_correct.mp3", "audio/music/topic_completion_round_done.mp3", "audio/music/topic_cubes_correct.mp3", "audio/music/topic_cubes_round_done.mp3", "audio/music/topic_equation_correct.mp3", "audio/music/topic_equation_round_done.mp3", "audio/music/topic_matrix_correct.mp3", "audio/music/topic_matrix_round_done.mp3", "audio/music/topic_memory_correct.mp3", "audio/music/topic_memory_round_done.mp3", "audio/music/topic_pattern_correct.mp3", "audio/music/topic_pattern_round_done.mp3", "audio/music/topic_pictures_correct.mp3", "audio/music/topic_pictures_round_done.mp3", "audio/music/topic_verbal_correct.mp3", "audio/music/topic_verbal_round_done.mp3", "audio/sfx/correct.mp3", "audio/sfx/fill.mp3", "audio/sfx/pick.mp3", "audio/sfx/reveal.mp3", "audio/sfx/round_done.mp3", "audio/sfx/star.mp3", "audio/sfx/sticker.mp3", "audio/sfx/tap.mp3", "audio/sfx/unlock.mp3", "audio/sfx/whoosh.mp3", "audio/sfx/wrong.mp3", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/apple-touch-icon.png", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "index.html", "main.dart.js", "manifest.json", "splash/essiz.png", "version.json"];
const PREFIX = 'essiz-akademi-';
const CACHE = PREFIX + VERSION;
const SCOPE = self.registration.scope;

function abs(path) {
  return new URL(path, SCOPE).toString();
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // Her dosya ayrı: biri başarısız olursa (ağ) kurulum yine de tamamlanmaz,
      // yarım önbellek etkinleşmesin.
      await Promise.all(
        FILES.map((f) =>
          fetch(abs(f), { cache: 'reload' }).then((r) => {
            if (!r.ok) throw new Error(f + ' ' + r.status);
            return cache.put(abs(f), r);
          }),
        ),
      );
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith(PREFIX) && k !== CACHE)
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

// Sayfa ilk yüklemede (hizmet işçisi henüz denetimde değilken) çektiği
// motor dosyalarını (CanvasKit vb.) bildirir; çevrimdışı açılış için saklanır.
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'warm' || !Array.isArray(data.urls)) return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      for (const u of data.urls) {
        if (!u.startsWith(SCOPE) || (await cache.match(u))) continue;
        try {
          const r = await fetch(u);
          if (r.ok) await cache.put(u, r);
        } catch (_) {
          /* ağ yok: sonra */
        }
      }
    })(),
  );
});

async function fromRange(response, rangeHeader) {
  const m = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  if (!m) return response;
  const buf = await response.arrayBuffer();
  const start = m[1] === '' ? Math.max(0, buf.byteLength - Number(m[2])) : Number(m[1]);
  const end = m[1] !== '' && m[2] !== '' ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
    },
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const key = req.mode === 'navigate' ? abs('index.html') : req.url.split('#')[0];
      let hit = await cache.match(key, { ignoreSearch: req.mode === 'navigate' });
      if (hit) {
        const range = req.headers.get('range');
        return range ? fromRange(hit, range) : hit;
      }
      const res = await fetch(req);
      // Listede olmayan ama kapsam içi başarılı yanıtlar da saklanır.
      if (res.ok && res.status === 200 && !req.headers.get('range')) {
        cache.put(req, res.clone());
      }
      return res;
    })(),
  );
});
