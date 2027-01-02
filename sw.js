// Lets the course open without internet. Own files: newest version first, saved copy if unreachable.
// Python and fonts come from fixed web addresses, so a saved copy is used first.
const APP = 'course-app-v1', WEB = 'course-web-v1';
const FILES = ['./', 'index.html', 'lessons.js', 'lessons-more.js', 'lessons-data.js', 'lessons-core.js', 'extras.js', 'extras-more.js', 'projects.js', 'tutorials.js', 'questions.js', 'interview.js', 'next.js', 'topics.js', 'database.js', 'narrator.js', 'app.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('course-') && k !== APP && k !== WEB).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (u.pathname.endsWith('/check.php')) return; // the database check must always be a new answer
  if (u.origin === location.origin) e.respondWith(own(r));
  else if (['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com', 'pypi.org', 'files.pythonhosted.org'].includes(u.hostname)) e.respondWith(web(r));
});
async function own(r) {
  const c = await caches.open(APP), saved = () => c.match(r, { ignoreSearch: true });
  try {
    const n = await fetch(r, { cache: 'no-cache', signal: AbortSignal.timeout(5000) });
    if (n.ok) await c.put(r.url.split(/[?#]/)[0], n.clone()); return n;
  } catch (x) { const s = await saved() || (r.mode === 'navigate' && await c.match('./')); if (s) return s;
    return fetch(r) } // nothing saved yet, so give a slow connection all the time it needs
}
async function web(r) {
  const c = await caches.open(WEB), s = await c.match(r.url);
  // A copy saved without permission headers ("opaque") cannot answer a request that needs them.
  if (s && !(s.type === 'opaque' && r.mode === 'cors')) return s;
  const n = await fetch(r); if (n.ok || n.type === 'opaque') await c.put(r.url, n.clone()); return n;
}
