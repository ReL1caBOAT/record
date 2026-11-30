/* 万页集 · 离线缓存 */
const VERSION = "v3";
const CACHE = "wanyeji-" + VERSION;

const CORE = [
  "./",
  "./index.html",
  "./standalone.html",
  "./manifest.webmanifest",
  "./assets/icons/favicon.svg",
  "./assets/icons/favicon-32.png",
  "./assets/icons/apple-touch-180.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/fonts/fusion-pixel.css",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Arrows.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Basic-Latin.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Block-Elements.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Bopomofo.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Box-Drawing.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Braille-Patterns.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Compatibility-Forms.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Compatibility.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Radicals-Supplement.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Symbols-and-Punctuation.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-001.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-002.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-003.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-004.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-005.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-006.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-007.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-008.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-009.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-010.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-011.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-012.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-013.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-014.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-015.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-016.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-017.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-018.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-019.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-A-001.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-A-002.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-B-001.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-B-002.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-C.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-D.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-E.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-F.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.CJK-Unified-Ideographs-Extension-G.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Cyrillic.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Dingbats.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Enclosed-Alphanumeric-Supplement.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Enclosed-Alphanumerics.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Enclosed-CJK-Letters-and-Months.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.General-Punctuation.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Geometric-Shapes.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Greek-and-Coptic.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Halfwidth-and-Fullwidth-Forms.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Compatibility-Jamo.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-001.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-002.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-003.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-004.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-005.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-006.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-007.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-008.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-009.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-010.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hangul-Syllables-011.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Hiragana.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Ideographic-Description-Characters.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Ideographic-Symbols-and-Punctuation.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Kangxi-Radicals.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Katakana.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Latin-1-Supplement.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Latin-Extended-A.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Latin-Extended-Additional.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Latin-Extended-B.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Latin-Extended-C.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Latin-Extended-D.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Letterlike-Symbols.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Miscellaneous-Symbols.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Miscellaneous-Technical.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Number-Forms.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Private-Use-Area.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Specials.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Superscripts-and-Subscripts.woff2",
  "./assets/fonts/Fusion-Pixel-12px-Proportional-Simplified-Chinese.Vertical-Forms.woff2",
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    /* 逐个缓存：单个资源失败不至于让整份离线包作废 */
    await Promise.all(CORE.map(async url => {
      try {
        await cache.add(new Request(url, { cache: "reload" }));
      } catch (e) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* 页面：先走网络拿最新版，断网时回落到缓存里的首页 */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  /* 静态资源：缓存优先 */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});