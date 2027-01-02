// Web app features: install button and saving everything for offline use.
{
const web = location.protocol.startsWith('http'), can = web && 'serviceWorker' in navigator;
if (can) navigator.serviceWorker.register('sw.js').catch(() => {});
let ask = null; const installed = () => matchMedia('(display-mode: standalone)').matches;
let have = false; const saved = () => have;
// Look at what is really stored, because a browser may clear it when the disk is full.
const look = async () => { try { const k = (await (await caches.open('course-web-v1')).keys()).map(r => r.url); have = ['pyodide.asm.wasm', 'numpy', 'pandas', 'matplotlib', 'scikit_learn', 'flask', 'openpyxl', 'sqlite3'].every(n => k.some(u => u.includes(n))) } catch { have = false } };
function mount() {
  if (!window.course || course.page || document.querySelector('#interview')) return; const b = document.createElement('section'); b.className = 'band panel';
  b.innerHTML = `<div><h2>Use it as an app</h2><p id="amsg" role="status"></p><div class="row"><button class="main" id="ainstall" hidden>Install the app</button><button id="aoff" hidden>Save for offline use</button></div></div>`;
  document.querySelector('#app').append(b);
  document.querySelector('#ainstall').onclick = async () => { const p = ask; ask = null; if (p) { p.prompt(); await p.userChoice } draw() };
  document.querySelector('#aoff').onclick = save; draw(); if (can) look().then(() => draw());
}
function draw(t) {
  const m = document.querySelector('#amsg'); if (!m) return;
  m.textContent = t || (!can ? 'You opened the course as a plain file. To install it or save it for offline use, open it with "Start course.cmd" in the course folder.'
    : installed() ? 'You are using the installed app.' : ask ? 'Install the course to give it its own window and an icon in the Start menu.' : 'You can install the course from your browser menu. In Edge, look under More tools, then Apps.')
    + (can && !t ? (saved() ? ' Python is saved on this device, so the code box works offline.' : ' Lessons work offline after your first visit. Save it for offline use to make the code box work too.') : '');
  document.querySelector('#ainstall').hidden = !ask || installed(); const o = document.querySelector('#aoff'); o.hidden = !can; o.textContent = saved() ? 'Save for offline again' : 'Save for offline use';
}
// The letters of the course come from Google Fonts. Ask for them again, so the saved copy has them too. Without them the course still works.
async function fonts() {
  try {
    const css = await (await fetch(document.querySelector('link[href*="fonts.googleapis.com/css2"]').href)).text();
    await Promise.all([...css.matchAll(/\/\* latin \*\/[^}]*?url\(([^)]+)\)/g)].map(m => fetch(m[1])));
  } catch {}
}
async function save() {
  const o = document.querySelector('#aoff'); o.disabled = true; draw('Downloading Python and the data science libraries. This can take a few minutes. Please stay on this page.');
  let msg; try {
    await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(r, 15000))]); // a browser that refuses offline storage is never ready
    if (!navigator.serviceWorker.controller) await Promise.race([new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true })), new Promise(r => setTimeout(r, 4000))]);
    if (!navigator.serviceWorker.controller) msg = 'Reload this page once, then try again.';
    else {
      navigator.storage?.persist?.(); course.stopPy();
      const d = await course.runPy('import numpy, pandas, matplotlib.pyplot, sklearn.linear_model, sklearn.tree, sklearn.model_selection\nimport flask\nimport openpyxl\nimport sqlite3\nprint("ok")');
      if (d.r?.out.trim() === 'ok') { await fonts(); await look(); msg = !have ? 'Python runs, but this browser did not keep a copy. Check that the disk has free space, then try again.' : 'Done. The whole course now works without internet on this device.' }
      else msg = d.stopped ? 'The download was stopped. Press the button to try again.' : 'The download did not finish. Check your internet connection and try again.';
    }
  } catch { msg = 'Something went wrong while saving. Please try again.' }
  o.disabled = false; draw(msg);
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; draw() });
addEventListener('appinstalled', () => { ask = null; draw('Installed. You can now open the course from the Start menu.') });
addEventListener('course:page', mount); mount();
}
