// The welcome interview (#/start). The answers choose a path through the lessons. They stay in this browser.
// Lesson numbers in a path are the ones on the course map; 27 is the final test.
var course_interview = (() => {
const KEY = 'py2ds-about', BASICS = [1, 2, 3, 4, 5, 6, 7, 8, 9], ALL = Array.from({ length: 27 }, (_, i) => i + 1);
const WHY = {
  data: { t: 'To work with data', goal: 'work with data', path: [...BASICS, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21], say: 'Good choice. Python is one of the main languages for data work.', plan: 'You will learn the basics first, then files, tables, dates, databases, charts and machine learning.' },
  office: { t: 'To save time on boring tasks', goal: 'save time on boring tasks', path: [...BASICS, 11, 12, 26, 25, 15], say: 'I like that. Repeating the same job by hand is exactly what Python is for.', plan: 'After the basics you learn about modules and files. Then come scripts that sort files, Excel files, and tables with pandas.' },
  apps: { t: 'To build websites or apps', goal: 'build websites and apps', path: [...BASICS, 10, 12, 13, 19, 22, 24], say: 'Lovely. It feels good to make something other people can use.', plan: 'After the basics you learn about files, classes and databases, and then you build web apps and desktop apps. The last two have a project for your own computer.' },
  money: { t: 'To understand money and finance', goal: 'understand money with Python', path: [...BASICS, 11, 23, 14, 15, 16, 17, 18, 20], say: 'Useful. Python is good at careful sums that repeat every month.', plan: 'After the basics you learn about modules and go to the finance lesson, then number tools, tables, cleaning data, dates and charts.' },
  career: { t: 'For school or a job', goal: 'use Python for school or a job', path: ALL, say: 'That is a strong reason. A wide base will help you there.', plan: 'You will take the whole course in order, and finish with the final test.' },
  curious: { t: 'I am just curious', goal: 'see what Python can do', path: ALL, say: 'Curiosity is a fine reason to start.', plan: 'You will take the whole course in order. Change your answers any time you find something you like.' }
};
const LEVEL = {
  none: { t: 'Never', say: 'No problem. We start from the very first line.', plan: 'You are new to code, so take the lessons in order and press Teach me in each one.' },
  bit: { t: 'A little', say: 'Good. Some of the first lessons will feel familiar.', plan: 'You know a little already. Move quickly through what you remember, and slow down when something is new.' },
  some: { t: 'Yes, I can write small programs', say: 'Great. Then you can move faster at the start.', plan: 'You already write small programs. In lessons 1 to 9, try the quiz first. If you get every question right, go straight to the coding challenge.' }
};
const TIME = {
  short: { t: 'About 10 minutes', days: 3, plan: 'With 10 minutes a day, give each lesson about three days: watch, then the quiz, then the coding challenge.' },
  mid: { t: 'About 30 minutes', days: 1, plan: 'With 30 minutes a day, try one lesson a day. If a challenge is hard, give it a second day.' },
  long: { t: 'An hour or more', days: 0.5, plan: 'With an hour a day, you can try two lessons a day. Do not rush the coding challenges.' }
};
const Q = [
  { k: 'name', q: 'What should I call you?', hint: 'A first name or nickname is enough.', max: 30 },
  { k: 'why', q: 'Why do you want to learn Python?', o: WHY },
  { k: 'dream', q: 'What is one thing you would love to make or do with Python?', hint: 'For example: a list that tracks our equipment. You can skip this one.', max: 140 },
  { k: 'level', q: 'Have you written code before?', o: LEVEL },
  { k: 'time', q: 'How much time can you give it on a normal day?', o: TIME }
];

let about = {}; try { about = JSON.parse(localStorage.getItem(KEY)) || {} } catch {}
addEventListener('storage', e => { if (!e.key || e.key === KEY) try { about = JSON.parse(e.newValue) || {} } catch { about = {} } });
const keep = () => { try { Object.keys(about).length ? localStorage.setItem(KEY, JSON.stringify(about)) : localStorage.removeItem(KEY) } catch {} };
const has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
// The finished interview, or null. Used by the course map and the Next buttons.
function plan() {
  if (!has(WHY, about.why) || !has(LEVEL, about.level) || !has(TIME, about.time)) return null;
  const path = WHY[about.why].path, days = Math.ceil(path.length * TIME[about.time].days);
  return { name: String(about.name || ''), dream: String(about.dream || ''), goal: WHY[about.why].goal, path, days, tips: [WHY[about.why].plan, LEVEL[about.level].plan, TIME[about.time].plan] };
}

let step = 0, voice = true, draft = {}, app, names;
const $ = q => document.querySelector(q), esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
// Natural voices are made online, so only a voice stored on this device may say the learner's name.
const tell = () => { if (voice) window.teacher?.tell(spoken(window.teacher.local())); };
let spoken = () => '';

function react(named = true) { // what the teacher says about the answer just given
  if (!step) return 'Hello! I am your Python teacher. Before we start, I have five short questions, so I can suggest the best lessons for you.';
  const p = Q[step - 1], v = draft[p.k];
  if (p.k === 'name') return v ? `Nice to meet you${named ? ', ' + v : ''}.` : 'That is fine. We can still be friends.';
  if (p.k === 'dream') return v ? 'I will remember that, and show it on your course map.' : 'No problem. You will find ideas as you learn.';
  return p.o[v]?.say || '';
}
function draw(focus) {
  const box = $('#interview'), q = Q[step], said = react(), mute = `<button id="ivoice">${voice ? 'Turn voice off' : 'Turn voice on'}</button>`;
  spoken = named => react(named) + ' ' + q.q;
  box.innerHTML = `<div class="ivtop">${window.teacher?.face || ''}<p id="isay">${esc(said)}</p></div>
  <div class="card"><p class="cap">Question ${step + 1} of ${Q.length}</p><h2 id="iq" tabindex="-1">${esc(q.q)}</h2>
  ${q.o ? `<div role="group" aria-labelledby="iq" style="margin-top:14px">${Object.entries(q.o).map(([k, o]) => `<button class="opt" data-k="${k}" aria-pressed="${draft[q.k] === k}">${esc(o.t)}</button>`).join('')}</div>`
    : `<form id="iform"><p id="ihint">${esc(q.hint)}</p><input id="itext" aria-labelledby="iq" aria-describedby="ihint" maxlength="${q.max}" autocomplete="off" value="${esc(draft[q.k] || '')}"><button class="main">Next</button></form>`}</div>
  <div class="row" style="margin-top:18px">${step ? '<button id="iback">Back</button>' : ''}${mute}</div>`;
  const next = v => { draft[q.k] = v; step++; step < Q.length ? draw(true) : done() };
  if (q.o) box.querySelectorAll('.opt').forEach(b => b.onclick = () => next(b.dataset.k));
  else $('#iform').onsubmit = e => { e.preventDefault(); next($('#itext').value.trim().replace(/\s+/g, ' ')) };
  if (step) $('#iback').onclick = () => { step--; draw(true) };
  buttons();
  if (focus) { $(q.o ? '#iq' : '#itext').focus({ preventScroll: true }); box.scrollIntoView({ block: 'start' }); tell() }
}
function buttons() {
  $('#ivoice').onclick = e => { voice = !voice; e.target.textContent = voice ? 'Turn voice off' : 'Turn voice on'; voice ? tell() : window.teacher?.hush() };
}
function done() {
  about = Object.fromEntries(Object.entries(draft).filter(([, v]) => v)); keep(); result(true);
}
function result(focus) {
  const p = plan(), box = $('#interview'), head = `${p.name ? p.name + ', here' : 'Here'} is your plan`, first = p.path[0];
  const time = `Your path has ${p.path.length} ${p.path.includes(27) ? 'parts' : 'lessons'}. At that pace it takes about ${p.days} days. This is only a rough guide.`;
  spoken = named => `Thank you. ${named ? head : 'Here is your plan'}. ${p.tips.join(' ')} ${time}`;
  box.innerHTML = `<div class="ivtop">${window.teacher?.face || ''}<p id="isay">Thank you. I have what I need.</p></div>
  <div class="card"><h2 id="iq" tabindex="-1">${esc(head)}</h2><p><b>Your goal:</b> ${esc(p.goal)}.</p>${p.dream ? `<p><b>Your dream project:</b> ${esc(p.dream)}</p>` : ''}
  ${p.tips.map(t => `<p>${esc(t)}</p>`).join('')}<p>${esc(time)}</p>
  <ol class="path">${p.path.map(n => `<li><a href="#/${n}">${n}. ${esc(names[n - 1])}</a></li>`).join('')}</ol>
  <p><b>Projects on your path:</b> ${PROJECTS.filter(x => p.path.includes(x.after)).map(x => `<a href="#/project/${x.id}/1">${esc(x.name)}</a> (after lesson ${x.after})`).join(', ')}.</p>
  <p>Lessons open one at a time, in this order. Finish the quiz and the coding challenge in one to open the next. Any other lessons open after your path.</p></div>
  <div class="row" style="margin-top:18px"><a class="btn main" href="#/">See my course map</a><button id="iagain">Change my answers</button><button id="iforget">Delete my answers</button><button id="ivoice">${voice ? 'Turn voice off' : 'Turn voice on'}</button></div>`;
  $('#iagain').onclick = () => { draft = { ...about }; step = 0; draw(true) };
  $('#iforget').onclick = () => { about = {}; draft = {}; step = 0; keep(); draw(true) };
  buttons();
  if (focus) { $('#iq').focus({ preventScroll: true }); scrollTo(0, 0); tell() }
}
function page(el, lessonNames) {
  app = el; names = lessonNames; step = 0; draft = { ...about };
  app.innerHTML = `<header class="band top"><nav aria-label="Course"><a href="#/">Course map</a><span>Welcome</span></nav><div><h1 tabindex="-1">Let us get to know each other</h1><p>Five short questions. Your answers are saved only in this browser. They are never sent anywhere.</p></div></header><section class="band panel"><div id="interview"></div></section>`;
  plan() ? result(false) : draw(false);
}
// The narrator calls this when the page is ready, because it loads after this file.
const ready = () => { const t = $('.ivtop'); if (t && !t.querySelector('.prof')) t.insertAdjacentHTML('afterbegin', window.teacher.face); if (!plan()) tell() };
return { page, plan, ready, Q };
})();
