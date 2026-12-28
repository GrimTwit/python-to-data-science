// The teacher. open: spoken first. ask[i]: a question spoken before animation step i, followed by thinking time. close: recap.
{
const HOME = 'Hello! I am your Python teacher. I will explain every lesson out loud, run the animation while I talk, and stop now and then to ask you something. Choose a lesson, press Teach me, and we will begin.';
const TEACH = [
  { open: 'Welcome to your first lesson. Think of Python as a very obedient helper. It follows your instructions exactly, one at a time, and it never guesses what you meant.',
    ask: { 4: 'Look at the sum inside the brackets. What will Python do with it before printing?' },
    close: 'Remember three things. Python reads from top to bottom. Text needs quotes. And print shows a result on the screen.' },
  { open: 'Programs need to remember things. Imagine writing a name on a sticky label and tying it to an object, so you can find that object again. That is a variable.',
    ask: { 4: 'The next line says age equals age plus 1. In mathematics that looks impossible. What do you think Python does with it?' },
    close: 'The big idea is this. The equals sign does not mean "is the same as". It means: work out the right side, then give it the name on the left.' },
  { open: 'Names, addresses, messages. A lot of data is text. Picture a string as beads on a thread, where every bead is one character with a number under it.',
    ask: { 2: 'Now the index is minus 1. Which letter could that be?', 3: 'Next is a slice from 0 to 3. Will we get three letters or four?' },
    close: 'So, count from 0, use minus 1 for the last character, and remember that a slice stops just before its end number.' },
  { open: 'You make decisions all day. If it rains, take an umbrella. Otherwise, leave it at home. Today you will teach a program to choose in the same way.',
    ask: { 2: '82 did not pass the first question. What will Python check next?', 4: 'The grade is now Pass. Do you think Python still looks at the else part?' },
    close: 'Python checks the questions in order and stops at the first one that is True. That is why the order of your questions matters.' },
  { open: 'Computers are wonderful at boring, repeated work, and they never get tired. A loop is how you hand that work over.',
    ask: { 4: 'The total is 4, and n is now 7. What will the new total be?' },
    close: 'This pattern is worth learning by heart. Start with zero, add inside the loop, and print after the loop.' },
  { open: 'Think of a queue of people. New people join at the end, somebody may step into the middle, and somebody may leave. A list behaves in just the same way.',
    ask: { 2: 'We are about to put a 6 at index 1. What will happen to the 8 that is sitting there now?', 3: 'Now we remove the 8. Will there be an empty space left behind?' },
    close: 'Lists keep their order, they start counting at 0, and they can grow and shrink while your program runs.' },
  { open: 'When you look up a friend on your phone, you do not scroll by position. You search for the name. A dictionary gives your program that same power.',
    ask: { 3: 'Pen is already in the dictionary, with the value 12. If we store 10 for pen, will there be two pens or just one?' },
    close: 'Use a list when the order matters. Use a dictionary when you want to look something up by name.' },
  { open: 'Imagine a kitchen blender. You put something in, it does its job, and something comes out. You do not rebuild the blender every time you use it. A function is your own machine like that.',
    ask: { 4: 'The function has its answer. What do you think happens to w and h when it finishes?' },
    close: 'Define it once, and call it many times. Arguments go in, and return sends one result back out.' },
  { open: 'Everybody gets errors. Professional programmers see them every single day. An error message is not telling you off. It is a clue that shows you where to look.',
    ask: { 3: 'The next value is the word abc. Can Python turn that into a number?' },
    close: 'Put the risky line inside try. Say what to do in except. And always name the error that you expect.' },
  { open: 'Welcome to data science! From here on, we work with many numbers at the same time. Imagine changing the price of a thousand products with one short line. That is what NumPy is for.',
    ask: { 4: 'Soon we will ask whether the new prices are greater than 30. There are three numbers. How many answers will we get back?' },
    close: 'Write the calculation once and it reaches every number. And a mask of True and False values lets you keep just the ones you want.' },
  { open: 'If you have used a spreadsheet, you already understand the idea of pandas. The difference is that your steps are written down, so you can repeat them on new data in a second.',
    ask: { 2: 'The pass mark is 75. Look at the scores. Which students will stay in the table?' },
    close: 'Load the table, look at it, pick your columns, and filter your rows. You will do these steps in almost every project.' },
  { open: 'Here is a secret about data work. Real data is untidy. Think of cooking. Before you can cook, you wash and sort the ingredients. Cleaning data is the same.',
    ask: { 1: 'Look at the row with the gap. What would you do with it?', 3: 'Now the rows are in two piles. What is the total of the red pile?' },
    close: 'Clean first, then group. Split the rows into piles, calculate one answer for each pile, and combine the answers.' },
  { open: 'Suppose nine ordinary people are in a room and a billionaire walks in. The average person in that room is now extremely rich. But is that true for anybody else? Let us see why averages can fool you.',
    ask: { 3: 'A new person studied for 170 minutes. What will that do to the mean?', 4: 'The mean moved a long way. Will the median move as much?' },
    close: 'When the mean and the median are far apart, look for an outlier. And always draw your data before you trust a single number.' },
  { open: 'You already do machine learning in your head. After watching a few buses arrive, you can guess when the next one will come. You found a pattern and used it. Now the computer will do the same.',
    ask: { 3: 'This line has large errors. How would you move it to get closer to the dots?', 4: 'Now imagine a new student who studies for 6 hours. How could you use the line to guess the score?' },
    close: 'Show examples, find the pattern, predict something new. And always test the model on data it has never seen. You have now gone all the way from print to machine learning.' },
  { open: 'You made it to the end. I am proud of the work you have put in. Take your time here, because there is no clock.',
    ask: {}, close: 'Read each question slowly and trust what you have learned. Good luck!' }
];

/* Turn code symbols into words that a voice can say. The subtitles keep the original text. */
const SAY = {
  'Use == equal, != not equal, <, >, <= and >=.': 'You can ask whether two values are equal, not equal, less than, greater than, and so on. The symbols are on the screen.',
  'A single = stores a value; a double == asks a question.': 'One equals sign stores a value. Two equals signs ask a question.',
  'Use & and put brackets around each condition: df[(df["score"] > 60) & (df["score"] < 90)].': 'Use the and sign, and put brackets around each condition, like the example on the screen.',
  'Use & for and, | for or.': 'Use the ampersand for and, and the vertical bar for or.',
  'shape tells you the size as (rows, columns).': 'Shape tells you the size: rows first, then columns.'
};
const speakable = t => SAY[t] || t.replace('groupby("team")', 'group by team')
  .replace(/([a-z])\.([a-z])/gi, '$1 dot $2').replace(/\b(\w+)\(([a-z]+)\)/gi, '$1 of $2').replace(/ZeroDivisionError/g, 'zero division error')
  .replace(/(\w)\("(\w+)"\)/g, '$1 of "$2"').replace(/\b([a-z_.]+)\((\d+), (\d+)\)/gi, '$1 $2, $3').replace(/\b(range|append|remove|insert)\((\d+)\)/g, '$1 $2')
  .replace(/(\w)\(\)/g, '$1').replace(/\[(-?\d+):(-?\d+)\]/g, ', $1 to $2,').replace(/\["(\w+)"\]/g, ' $1').replace(/(\w)\[(-?\d+)\]/g, '$1 at index $2')
  .replace(/\*\s*(?=\d)/g, ' times ').replace(/ \* /g, ' times ').replace(/ \/ /g, ' divided by ').replace(/ \+ /g, ' plus ').replace(/>=/g, ' greater than or equal to ').replace(/<=/g, ' less than or equal to ').replace(/!=/g, ' not equals ').replace(/==/g, ' double equals ')
  .replace(/>/g, ' greater than ').replace(/</g, ' less than ').replace(/\+=/g, ' plus equals ').replace(/=/g, ' equals ').replace(/ \+/g, ' plus').replace(/#/g, 'hash').replace(/&/g, 'the and sign').replace(/ \| /g, ' the bar sign ').replace(/@/g, 'at').replace(/%/g, ' percent')
  .replace(/(^|[\s,(])-(?=\d)/g, '$1minus ').replace(/["{}\[\]]/g, '').replace(/_/g, ' ').replace(/\bf-string\b/g, 'f string')
  .replace(/\bnp\b/g, 'N P').replace(/\bis_?na\b/gi, 'is N A').replace(/\bdropna\b/g, 'drop N A').replace(/\bfillna\b/g, 'fill N A').replace(/\bNaN\b/g, 'N, a, N').replace(/\bgroupby\b/g, 'group by')
  .replace(/\bNumPy\b/gi, 'num pie').replace(/\belif\b/g, 'else if').replace(/\blinspace\b/g, 'lin space').replace(/\barange\b/g, 'a range').replace(/\bCSV\b/g, 'C S V').replace(/scikit-learn/g, 'sy kit learn').replace(/\bdf\b/g, 'D F').replace(/\blen\b/g, 'length')
  .replace(/([a-z])(Error)\b/g, '$1 $2').replace(/\bDataFrame\b/g, 'data frame').replace(/([a-z])_([a-z])/gi, '$1 $2').replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').trim();
const sentences = t => t.split(/(?<=[.?!])\s+(?=[A-Z0-9"])/);

const face = `<svg class="prof" viewBox="0 0 90 90" aria-hidden="true"><path d="M20 90C14 70 34 74 38 58" fill="none" stroke="var(--snake)" stroke-width="22" stroke-linecap="round"/><ellipse cx="47" cy="46" rx="33" ry="27" fill="var(--snake)"/><ellipse cx="47" cy="59" rx="22" ry="11" fill="var(--belly)"/><g class="lids"><circle cx="35" cy="40" r="9" fill="#fff"/><circle cx="60" cy="40" r="9" fill="#fff"/><circle cx="37" cy="41" r="4" fill="#10273b"/><circle cx="62" cy="41" r="4" fill="#10273b"/></g><path d="M44 40h7M26 38l-8-3M69 38l8-3" stroke="#10273b" stroke-width="2.5"/><circle cx="35" cy="40" r="10.5" fill="none" stroke="#10273b" stroke-width="2.5"/><circle cx="60" cy="40" r="10.5" fill="none" stroke="#10273b" stroke-width="2.5"/><path d="M37 58q10 6 20 0" fill="none" stroke="#10273b" stroke-width="2.5" stroke-linecap="round"/><ellipse class="mouth" cx="47" cy="60" rx="9" ry="6" fill="#8f1f2b"/><path d="M47 5L83 17 47 29 11 17Z" fill="#10273b" stroke="#fff" stroke-width="1.5"/><path d="M76 19v14" stroke="#c93338" stroke-width="3" stroke-linecap="round"/></svg>`;

const synth = window.speechSynthesis, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = q => document.querySelector(q);
let opt = { voice: '', rate: '1' }; try { opt = { ...opt, ...JSON.parse(localStorage.getItem('py2ds-voice')) } } catch {}
const keep = () => { try { localStorage.setItem('py2ds-voice', JSON.stringify(opt)) } catch {} };
let offline = false; // set when an online voice fails, so a voice stored on the PC takes over
const human = v => /natural/i.test(v.name) ? 0 : /google/i.test(v.name) ? 1 : 2, accent = v => (v.name.match(/\(([^()]+)\)$/)?.[1] || '').replace('United States', 'US').replace('United Kingdom', 'UK').replace(' SAR', '');
const label = v => { const a = /^natural$/i.test(accent(v)) ? '' : accent(v); return v.name.replace(/^Microsoft /, '').replace(/ Online \(Natural\)/, '').replace(/ Multilingual/, ' 2').replace(/ - English.*$/, '') + (a ? ', ' + a : '') + (human(v) ? '' : ' (natural)') };
const voices = () => { const V = (synth?.getVoices() || []).filter(v => /^en/i.test(v.lang)), L = V.filter(v => v.localService); return (offline && L.length ? L : V).sort((a, b) => human(a) - human(b) || accent(a).localeCompare(accent(b)) || a.name.localeCompare(b.name)) };
const pick = () => { const V = voices(); return V.find(v => v.voiceURI === opt.voice) || V.find(v => /\b(Ava|Aria|Jenny)\b.*natural/i.test(v.name)) || V.find(v => /natural/i.test(v.name) && /en-US/i.test(v.lang)) || V.find(v => /natural|google us/i.test(v.name)) || V.find(v => v.localService && /zira/i.test(v.name)) || V[0] };

let token = 0, utter = null, timer = null, clock = null;
function hush() { token++; clearTimeout(timer); clearTimeout(clock); synth?.cancel(); document.body.classList.remove('talking') }
// Speak one sentence. A watchdog moves on if the browser never reports the end; without a voice, the subtitle stays for reading time.
function speak(text, then) {
  const my = token, t = speakable(text), rate = +opt.rate, ms = Math.max(1500, t.length * 75 / rate), v = pick();
  let over = false; const end = () => { if (over || my !== token) return; over = true; clearTimeout(clock); document.body.classList.remove('talking'); then() };
  if (!synth || !v) { clock = setTimeout(end, ms); return }
  utter = new SpeechSynthesisUtterance(t); utter.voice = v; utter.lang = v.lang; utter.rate = rate; utter.pitch = 1.05;
  utter.onstart = () => { if (my === token) document.body.classList.add('talking') };
  utter.onend = end; utter.onerror = e => { if (over || my !== token) return; if (!v.localService && !offline && !/interrupted|cancel|not-allowed/.test(e.error) && synth.getVoices().some(x => x.localService && /^en/i.test(x.lang))) { over = true; clearTimeout(clock); offline = true; fill(); return speak(text, then) } if (!/interrupted|cancel/.test(e.error)) { clearTimeout(clock); clock = setTimeout(end, ms) } };
  clock = setTimeout(end, ms * 2.2 + 5000);
  synth.speak(utter);
}

let plan = [], at = 0, line = 0, running = false, sound = false, lit = null;
const bar = document.createElement('section'); bar.id = 'teacher'; bar.hidden = true; bar.setAttribute('aria-label', 'Teacher');
bar.innerHTML = `${face}<div><p id="sub"></p><div class="row"><button class="main" id="tpause">Pause</button><button id="tback">Back</button><button id="tskip">Skip</button><button id="tstop">Stop</button><span id="tpos"></span></div></div>`;
document.body.append(bar);

function light(el, block = 'center') {
  if (lit !== el) { lit?.classList.remove('lit'); lit = el || null; if (el && !el.matches('.player,h1')) el.classList.add('lit') }
  if (!el) return; const room = innerHeight - bar.offsetHeight; let r = el.getBoundingClientRect();
  if (block === 'start') { // keep the code and the whole animation above the teacher bar
    const top = $('.code').getBoundingClientRect().top, bottom = $('.stage').getBoundingClientRect().bottom;
    if (top < 0 || bottom > room) scrollTo({ top: scrollY + (bottom - top + 24 <= room ? top - 12 : bottom - room + 12), behavior: calm ? 'auto' : 'smooth' });
    return;
  }
  if (r.top < 0 || r.bottom > room) scrollTo({ top: Math.max(0, scrollY + r.top - (r.height > room ? 16 : (room - r.height) / 2)), behavior: calm ? 'auto' : 'smooth' });
}
function show() { $('#tpause').textContent = running ? 'Pause' : 'Continue'; $('#tpos').textContent = `Part ${at + 1} of ${plan.length}`; $('#tback').disabled = at === 0 }
function play() {
  hush(); const p = plan[at]; if (!p) return finish(); running = true; show();
  if (line === 0) { p.act?.(); light(p.el?.(), p.block) }
  const S = sentences(p.text), my = token;
  $('#sub').textContent = S[line];
  speak(S[line], () => {
    if (++line < S.length) return play();
    if (p.think) { $('#sub').textContent = S.at(-1) + ' Think about it...'; bar.classList.add('think') }
    timer = setTimeout(() => { if (my !== token) return; bar.classList.remove('think'); line = 0; at++; at < plan.length ? play() : finish() }, p.think ? 4500 : 450);
  });
}
const pause = () => { hush(); bar.classList.remove('think'); running = false; line = Math.min(line, sentences(plan[at]?.text || '').length - 1); show() };
const jump = d => { bar.classList.remove('think'); at = Math.max(0, at + d); line = 0; at < plan.length ? play() : finish() };
function close() { hush(); bar.classList.remove('think'); running = false; light(null); bar.hidden = true; document.body.classList.remove('taught') }
function finish() { close(); $('#teach')?.replaceChildren('Teach me again') }
function start(p) { close(); if (!p.length) return; plan = p; at = line = 0; sound = true; bar.hidden = false; document.body.classList.add('taught'); play() }

function lessonPlan(i) {
  const T = TEACH[i], l = [...course.LESSONS, course.FINAL][i], h1 = () => $('h1'), out = [{ text: T.open, el: h1 }, { text: l.intro, el: h1 }];
  if (l.steps) {
    const player = () => $('.player');
    l.steps.forEach((st, k) => {
      if (T.ask[k]) out.push({ text: T.ask[k], el: player, block: 'start', think: true, act: () => course.player.go(k - 1) });
      out.push({ text: (k ? '' : 'Let us watch it run. ') + st.say, el: player, block: 'start', act: () => course.player.go(k) });
    });
    l.notes.forEach(([h, p], k) => out.push({ text: `${k ? '' : 'Here are some things that are good to know. '}${h}. ${p}`, el: () => document.querySelectorAll('.three>div')[k] }));
    out.push({ text: 'Now watch out for this common mistake. ' + l.mistake[1], el: () => $('.err') });
  }
  out.push({ text: T.close }, { text: 'Now it is your turn. Answer the questions, then write your own program. I will read the feedback to you.', el: () => $('#tally') });
  return out;
}

function mount() {
  close(); sound = false; const k = course.page, box = document.createElement('div'); box.className = 'teachbox';
  box.innerHTML = `${face}<div><div class="row"><button class="main" id="teach">${k ? 'Teach me this lesson' : 'Meet your teacher'}</button><label for="tv">Voice</label><select id="tv"></select><label for="tr">Pace</label><select id="tr"><option value="0.8">Slower</option><option value="1">Normal</option><option value="1.2">Faster</option></select></div><p id="tnote"></p></div>`;
  $('.top')?.append(box) ?? 0; if (!k) { const c = $('.hero>div>div'); c.append(box) }
  $('#teach').onclick = () => start(k ? lessonPlan(k - 1) : [{ text: HOME, el: () => $('h1') }]);
  $('#tr').value = opt.rate; $('#tr').onchange = e => { opt.rate = e.target.value; keep(); if (running) play() };
  $('#tv').onchange = e => { opt.voice = e.target.value; keep(); if (running) play(); else { hush(); speak('Hello, I will be your teacher.', () => {}) } };
  fill();
  document.querySelectorAll('.q').forEach(addListen);
}
function fill() {
  const s = $('#tv'); if (!s) return; const V = voices(), cur = pick();
  s.replaceChildren(...V.map(v => new Option(label(v), v.voiceURI, false, v === cur)));
  s.disabled = !V.length; $('#tnote').textContent = V.length ? (offline ? 'The online voice could not be reached, so a voice from your computer is reading. Reload the page to try again.' : '') : 'This browser has no English voice, so the teacher will use subtitles only.';
}
function addListen(box) {
  if (box.querySelector('.listen')) return; const p = box.firstElementChild; if (!p) return;
  const b = document.createElement('button'); b.className = 'listen'; b.textContent = 'Listen';
  b.onclick = () => { if (running) pause(); hush(); sound = true;
    const o = [...box.querySelectorAll('.opt')].map(x => x.textContent), code = box.querySelector('.snip');
    read([p.textContent.replace(/^\d+\. /, '')].concat(o.length && !code ? o.map((x, i) => `${i ? '' : 'The choices are: '}${x}.`) : [])) };
  p.after(b);
}
const read = list => { const [a, ...r] = list; if (a) speak(a, () => read(r)) };

$('#tpause').onclick = () => running ? pause() : play();
$('#tback').onclick = () => jump(-1); $('#tskip').onclick = () => jump(1);
$('#tstop').onclick = () => { close(); sound = false; $('#teach')?.focus() };
// Using the animation buttons by hand pauses the teacher, so the two never fight over the step.
document.addEventListener('click', e => { if (running && e.target.closest('#play,#next,#back')) pause() }, true);
// Read feedback aloud once the learner has used the voice on this page.
let last = '';
new MutationObserver(ms => {
  document.querySelectorAll('.q').forEach(addListen);
  if (!sound || running) return;
  for (const m of ms) { const f = (m.target.closest ? m.target : m.target.parentElement)?.closest('.fb') || [...m.addedNodes].find(x => x.matches?.('.fb.yes,.fb.no'));
    if (f?.matches('.yes,.no') || (f && f.closest('.q') && f.textContent)) { const t = f.textContent; if (t && t !== last) { last = t; hush(); read(sentences(t)); setTimeout(() => last = '', 300) } return } }
}).observe($('#app'), { childList: true, subtree: true });
synth?.addEventListener?.('voiceschanged', fill);
addEventListener('course:page', mount); addEventListener('pagehide', hush);
window.teacher = { lessonPlan, speakable, sentences, TEACH, HOME };
mount();
}
