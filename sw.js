// Service worker for the flipchart site: keeps every flipchart on the tablet, so that a lesson opens with no connection.
// It is switched on in two ways: by opening any page of this site, or by the CMD Register (same web address), which
// registers it while the tablet has a connection. Tablets connect about twice a month, so everything is stored at once.
// The stored copies are refreshed whenever the tablet is online; a version change is needed only if a file is renamed or added.
const VERSION = "cmd-flipcharts-1";
const FILES = ["index.html",
  "lesson-a-leader-neighbor-work.html", "lesson-b-using-the-lessons.html",
  "lesson-01-two-quiet-conditions.html", "lesson-02-high-blood-pressure.html", "lesson-03-diabetes.html",
  "lesson-04-know-your-numbers.html", "lesson-05-less-salt.html", "lesson-06-less-sugar.html",
  "lesson-07-healthy-plate.html", "lesson-08-move-more.html", "lesson-09-alcohol-tobacco-stress-sleep.html",
  "lesson-10-medicine-every-day.html", "lesson-11-emergencies.html", "lesson-12-family-support.html"];

// Fetch and store one file; a file that fails is left for the next time, so one slow download does not lose the rest.
const store = (c, f) => fetch(new Request(f, { cache: "no-cache" })).then(r => r.ok ? c.put(f, r) : null).catch(() => null);
const storeAll = () => caches.open(VERSION).then(c => FILES.reduce((p, f) => p.then(() => store(c, f)), Promise.resolve()));

self.addEventListener("install", e => { e.waitUntil(storeAll().then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("cmd-flipcharts-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// The Register asks for a refresh each time it finds a connection.
self.addEventListener("message", e => { if (e.data === "refresh") e.waitUntil(storeAll()); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url), scope = new URL(self.registration.scope);
  if (u.origin !== scope.origin || !u.pathname.startsWith(scope.pathname) || u.pathname.includes("/review/")) return;
  const key = u.pathname.endsWith("/") ? "index.html" : u.pathname.slice(scope.pathname.length);
  // Network first, so that a corrected flipchart arrives when there is a connection; the stored copy when there is none.
  e.respondWith(caches.open(VERSION).then(c =>
    fetch(req).then(res => { if (res.ok) c.put(key, res.clone()); return res; })
      .catch(() => c.match(key).then(hit => hit || new Response("<p style='font:18px sans-serif;padding:24px'>This flipchart is not stored on this tablet yet. Open it once with a connection to the internet.</p>", { status: 503, headers: { "Content-Type": "text/html" } })))));
});
