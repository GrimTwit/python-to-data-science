// The page "What you can build next": tutorials (tutorials.js) with more ideas, and what to learn after the course.
var course_next = (() => {
// id: the tutorial in tutorials.js. uses: lesson numbers. more: programs to try without a tutorial.
const IDEAS = [
  { id: 'expenses', name: 'Expense tracker', uses: [5, 6, 7, 8, 9], what: 'Add what you spend, save it to a file, and see the total for each category.', more: 'Number guessing game, password generator, unit converter' },
  { id: 'attendance', name: 'Attendance report', uses: [15, 16, 17, 18, 20], what: 'Combine a class list with attendance dates, and find out who is often absent.', more: 'Sales report, survey results, weather trends' },
  { id: 'prices', name: 'Price predictor', uses: [15, 16, 20, 21], what: 'Learn from past prices, such as houses or used phones, and estimate a new one.', more: 'Predict ice cream sales from the temperature, sort flowers by size' },
  { id: 'news', name: 'Class announcements page', uses: [7, 8, 22], what: 'A small website that shows the latest news of your class or club.', more: 'Online quiz, simple personal site' },
  { id: 'savings', name: 'Savings planner', uses: [5, 8, 23], what: 'Type a goal and a monthly amount, and see how many months it takes.', more: 'Loan calculator, monthly budget' },
  { id: 'flashcards', name: 'Flashcards', uses: [6, 8, 24], what: 'A window that shows a question, and turns the card when you click.', more: 'Stock counter, tip calculator' },
  { id: 'stocklist', name: 'Inventory list', uses: [7, 8, 25], what: 'Keep a list of items in Excel, and get a warning when something is running low.', more: 'Invoice maker, monthly Excel report' },
  { id: 'photos', name: 'Photo organizer', uses: [5, 8, 26], what: 'Copy your photos into one folder for each month, with tidy names.', more: 'Tidy a downloads folder, back up a folder' }
];
const LATER = [
  { want: 'Websites with accounts and saved data', learn: 'HTML and CSS, databases (SQL), and login security', links: [['MDN: learn web development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'], ['Flask tutorial: build a blog', 'https://flask.palletsprojects.com/en/stable/tutorial/'], ['Python and SQLite', 'https://docs.python.org/3/library/sqlite3.html']] },
  { want: 'Phone apps', learn: 'Flutter, or Kotlin for Android and Swift for iPhone', links: [['Flutter documentation', 'https://docs.flutter.dev/'], ['Android courses', 'https://developer.android.com/courses']] },
  { want: 'Games', learn: 'Pygame for small games, or Godot for larger ones', links: [['Pygame documentation', 'https://www.pygame.org/docs/'], ['Godot introduction', 'https://docs.godotengine.org/en/stable/getting_started/introduction/']] },
  { want: 'Data work', learn: 'More SQL, more statistics and more machine learning. Then finish three to five projects that you can show', links: [['pandas user guide', 'https://pandas.pydata.org/docs/user_guide/index.html'], ['scikit-learn user guide', 'https://scikit-learn.org/stable/user_guide.html'], ['SQL as SQLite understands it', 'https://www.sqlite.org/lang.html']] }
];
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), $ = q => document.querySelector(q);

// names: lesson names in order. state: gives { href, text, open } for the id of a tutorial.
function page(app, names, state) {
  const card = d => {
    const t = state(d.id);
    return `<div class="pc idea"><h3>${esc(d.name)}</h3><p>${esc(d.what)}</p><p><b>Uses:</b> ${d.uses.map(n => esc(names[n - 1])).join(', ')}.</p><p><b>Then try alone:</b> ${esc(d.more)}.</p>${t.open ? `<p class="go"><a class="btn" href="${t.href}" aria-label="${esc(d.name)}. ${esc(t.text)}">${esc(t.text)}</a></p>` : `<p class="st8">${esc(t.text)}</p>`}</div>`;
  };
  app.innerHTML = `<header class="band top"><nav aria-label="Course"><a href="#/">Course map</a><span>After the course</span></nav><div><h1 tabindex="-1">What you can build next</h1><p>The best way to remember Python is to build something you really want. Each idea here has a step-by-step tutorial. Your code is checked at every step, and at the end you can download a full version for your computer.</p></div></header>
  <section class="band" id="ideas"><h2>Build these step by step</h2><p>Every tutorial opens when you finish the lesson it needs. When it is done, try one of the other ideas without help.</p><div class="cards">${IDEAS.map(card).join('')}</div></section>
  <section class="band panel" id="how"><h2>How to start your own project</h2><ol>
  <li><b>Pick a real problem.</b> Choose something that annoys you or takes too long.</li>
  <li><b>Make a tiny version.</b> It only has to do one thing, but it must work.</li>
  <li><b>Add one feature at a time.</b> Run the program after every change.</li>
  <li><b>Show it to someone.</b> Watch them use it, and fix what confuses them.</li></ol>
  <p><b>Be careful with real people.</b> Keep names, grades and other private data off public pages. A prediction about a person can be wrong or unfair, so a person should always make the decision.</p></section>
  <section class="band" id="later"><h2>What to learn after this course</h2><p>This course is a solid start, but it does not make you ready for a job by itself. Choose one direction and take your time. The links open official pages in a new tab and need internet.</p><div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))">${LATER.map(d => `<div class="pc idea"><h3>${esc(d.want)}</h3><p><b>Learn:</b> ${esc(d.learn)}.</p><ul>${d.links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div>`).join('')}</div>
  <p style="margin-top:28px"><a class="btn main" href="#/">Course map</a></p></section>`;
}
const talk = () => [
  { text: 'Once you can write programs, the fun part begins. Here are eight programs that you can build step by step, and I will help you with each one.', el: () => $('h1') },
  ...IDEAS.map((d, i) => ({ text: `${d.name}. ${d.what}`, el: () => document.querySelectorAll('#ideas .idea')[i] })),
  { text: 'Pick a real problem. Make a tiny version that works. Then add one feature at a time, and show it to someone. If your program is about real people, keep their information private.', el: () => $('#how') },
  { text: 'After that, choose one direction. ' + LATER.map(d => `For ${d.want[0].toLowerCase() + d.want.slice(1)}, learn ${d.learn}.`).join(' '), el: () => $('#later') },
  { text: 'You do not need to learn everything. Finish one small program, and then start the next one. I am proud of you.', el: () => $('h1') }];
talk.label = 'Tell me about these ideas';
return { page, talk, IDEAS, LATER };
})();
