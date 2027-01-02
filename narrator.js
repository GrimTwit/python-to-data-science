// The teacher. open: spoken first. ask[i]: a question spoken before animation step i, followed by thinking time. close: recap.
{
const HOME = 'Hello! I am your Python teacher. I will explain every lesson out loud, run the animation while I talk, and stop now and then to ask you something. If you are new, start with the short interview, and I will suggest a path for you. Or open your next lesson, press Teach me, and we will begin. Each lesson opens when you finish the quiz and the coding challenge in the one before it.';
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
  'When you write, put \\n where a new line must start.': 'When you write, put a backslash and the letter N where a new line must start.',
  'The sign & keeps what is in both sets.': 'The and sign keeps what is in both sets.',
  'The sign | joins them.': 'The bar sign joins them.',
  'For an empty set, write set(), because empty curly brackets make a dictionary.': 'For an empty set, write the word set with empty round brackets, because empty curly brackets make a dictionary.',
  'The short names np and pd are used everywhere in data science.': 'The short names N P and P D are used everywhere in data science.',
  'And every file you write is a module too: a file named tools.py can be used with import tools.': 'And every file you write is a module too. If you save a file with the name tools, other programs can use it with import tools.',
  'Python finds your own random.py first and imports that, so randint is missing and you get an AttributeError.': 'Python finds your own file named random first and imports that, so rand int is missing and you get an attribute error.',
  'Call it dice.py instead.': 'Call it dice instead.',
  'randint(1, 6) picks a whole number from 1 to 6.': 'rand int picks a whole number from 1 to 6.',
  'open() with "w" makes a new file for writing.': 'Open, with the letter W, makes a new file for writing.',
  'json.load() reads the text and builds a real dictionary again.': 'Jason dot load reads the text and builds a real dictionary again.',
  'json.dump() writes the dictionary into the file as text.': 'Jason dot dump writes the dictionary into the file as text.',
  'Without a letter, or with "r", you read.': 'Without a letter, or with the letter R, you read.',
  'With "w" you start a new empty file.': 'With the letter W you start a new empty file.',
  'With "a" you add to the end and keep what is there.': 'With the letter A you add to the end and keep what is there.',
  '"w" erases the old content at once.': 'The letter W erases the old content at once.',
  'Use "a" when you want to add something.': 'Use the letter A when you want to add something.',
  'ana.add(90) uses a function of the class, which is called a method.': 'Ana dot add uses a function of the class, which is called a method.',
  'When you write text.upper() or nums.append(5), you call a method of an object.': 'When you turn a text into capitals with upper, or add to a list with append, you call a method of an object.',
  'Without the special method __str__, print shows only the class name and a long code.': 'Without the special method named string, with two underscores on each side, print shows only the class name and a long code.',
  'Write def speak(self):': 'Write the word self in the brackets.',
  'Give a file name instead of :memory:, and call commit() after every change that you want to keep.': 'Give a file name instead of memory, and call commit after every change that you want to keep.',
  'There is only one row in this answer, so fetchone() is enough.': 'There is only one row in this answer, so fetch one is enough.',
  'fetchall() brings the answer back.': 'fetch all brings the answer back.',
  'read_sql() turns the answer into a pandas table, so you can clean it and draw charts from it.': 'Read S Q L turns the answer into a pandas table, so you can clean it and draw charts from it.',
  'For each category, largest first, it prints a line such as Food: 200.00 (80%).': 'For each category, largest first, it prints a line with the name, the total, and its share in percent.',
  'pop(0) takes the first card out of the deck.': 'pop with a zero takes the first card out of the deck.',
  'Add the route /news/ followed by a whole number.': 'Add a route with the word news, followed by a whole number.',
  'Write a function find_photos(folder) that returns a sorted list of the files that end in .jpg, .jpeg or .png, in small or capital letters.': 'Write a function find photos that receives a folder. It returns a sorted list of all the photo files, with endings in small or capital letters.',
  'Split them into X_train, X_test, y_train and y_test with test_size=0.25 and random_state=1.': 'Split them into a training part and a test part. The exact names and settings are on the screen.',
  'Write a function months_needed(goal, monthly, start=0) that returns the number of months. start is the money you already have.': 'Write a function months needed that receives the goal, the monthly amount, and the money you already have. It returns the number of months.',
  'Write a function change(stock, item, amount).': 'Write a function change that receives the stock, an item, and an amount.',
  'Write a function report(stock, limit=10) that saves report.xlsx with two sheets, named Stock and To order.': 'Write a function report that receives the stock and a limit. It saves an Excel file with two sheets, named Stock and To order.',
  'Make them the same first, with b["id"] = b["id"].astype(int).': 'Make them the same first, by turning the text ids into numbers with as type.',
  'You can also use dt.year, dt.day and dt.day_name().': 'You can also use D T dot year, D T dot day, and D T dot day name.',
  'To make text in the form you want, use dt.strftime.': 'To make text in the form you want, use D T dot S T R F time.',
  'There, %Y is the year, %m the month and %d the day.': 'There, percent capital Y is the year, percent m the month, and percent d the day.',
  'The short name .dt opens the date tools for a whole column.': 'The short name dot D T opens the date tools for a whole column.',
  'Here, dt.month takes the month number out of every date.': 'Here, D T dot month takes the month number out of every date.',
  'Then use dt to take out the month or the weekday, and subtract dates to count days.': 'Then use D T to take out the month or the weekday, and subtract dates to count days.',
  'With errors="coerce", a bad date becomes NaT, which is a gap for dates.': 'With errors equals coerce, a bad date becomes N, a, T, which is a gap for dates.',
  'To Python, "2027-01-05" is only text.': 'To Python, a date in quotes is only text.',
  '03/04/2027 is 3 April in many countries and March 4 in others.': 'Zero three, slash, zero four, means the third of April in many countries, and March the fourth in others.',
  'These are text, so Python compares them letter by letter and puts 10/2/2027 first.': 'These are text, so Python compares them letter by letter, and puts October before September.',
  'It accepts only digits, so /square/-3 is not found.': 'It accepts only digits, so an address with a minus number is not found.',
  'Add * and / to calculate.': 'Add multiplication and division to calculate.',
  'Put a star in front of a day that has an event, such as *14.': 'Put a star in front of a day that has an event.',
  'Print one line for each task, such as 1. [ ] Study Python.': 'Print one line for each task, with its number, an empty box, and the text.',
  'In an f-string, a comma adds thousands separators and .2f keeps two decimals.': 'In an f string, a comma adds thousands separators, and point 2 f keeps two decimals.',
  'PyInstaller can turn your program into an .exe file for people who do not have Python.': 'Pie installer can turn your program into a normal Windows program, for people who do not have Python.',
  'In an f-string, :03 fills the number with zeros up to three digits, so files sort correctly.': 'In an f string, colon zero three fills the number with zeros up to three digits, so files sort correctly.',
  'In a normal string, \\n means a new line and \\t means a tab, so this path breaks.': 'In a normal string, backslash n means a new line, and backslash t means a tab, so this path breaks.',
  'Use forward slashes, as in "C:/new/table", or put r before the quotes.': 'Use forward slashes instead, or put the letter r before the quotes.',
  'Use == equal, != not equal, <, >, <= and >=.': 'You can ask whether two values are equal, not equal, less than, greater than, and so on. The symbols are on the screen.',
  'A single = stores a value; a double == asks a question.': 'One equals sign stores a value. Two equals signs ask a question.',
  'Use & and put brackets around each condition: df[(df["score"] > 60) & (df["score"] < 90)].': 'Use the and sign, and put brackets around each condition, like the example on the screen.',
  'Use & for and, | for or.': 'Use the ampersand for and, and the vertical bar for or.',
  'shape tells you the size as (rows, columns).': 'Shape tells you the size: rows first, then columns.'
};
// The database lessons need other words: a star or a slash means something else in SQL.
const sqlWords = t => t.replace(/127\.0\.0\.1/g, '127 dot 0 dot 0 dot 1').replace(/\{\{.*?\}\}/g, 'the curly brackets').replace(/@(\w+)/g, '$1').replace(/\$(\w+)/g, '$1').replace(/->/g, ' arrow ').replace(/::/g, ' ')
  .replace(/(^|\s)\/(?=\w)/g, '$1slash ').replace(/(\w)\/(?=\w)/g, '$1 slash ').replace(/(^|\s)\.env\b/g, '$1dot env').replace(/\.blade\.php\b/g, ' dot blade dot P H P').replace(/(\w)\.php\b/g, '$1 dot P H P')
  .replace(/\bphp-practice\b/g, 'P H P practice').replace(/\bPHP\b/gi, 'P H P').replace(/\bHTML\b/g, 'H T M L').replace(/\bSQLite\b/g, 'S Q Lite').replace(/\bMySQL\b/g, 'my S Q L').replace(/\b(SQL|DDL|DML|DCL|TCL|DQL)\b/g, m => m.split('').join(' ')).replace(/\bid\b/g, 'I D').replace(/\bINT\b/g, 'integer').replace(/\bVARCHAR\b/g, 'var char').replace(/\bLgal\b/g, 'the wrong name').replace(/\bphpMyAdmin\b/g, 'P H P my admin').replace(/\bcsrf\b/gi, 'C S R F').replace(/\bXAMPP\b/g, 'zamp')
  .replace(/(\w)\(\)/g, '$1').replace(/["{}\[\]]/g, '').replace(/_/g, ' ').replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').trim();
const speakable = t => course.sql ? sqlWords(t) : SAY[t] || t.replace(/\\([a-z])\b/g, (m, c) => 'backslash ' + c.toUpperCase()).replace(/\{(\d)\}/g, 'the $1 in curly brackets').replace(/__(?!init)(\w+?)__/g, 'double underscore $1').replace(/"--"/g, 'two dashes')
  .replace(/\b(pen)(up|down)\b/g, '$1 $2').replace(/\bgoto\b/g, 'go to').replace(/\bpopleft\b/g, 'pop left').replace(/\bfindall\b/g, 'find all').replace(/\bfullmatch\b/g, 'full match').replace(/\bon(key|timer)\b/g, 'on $1').replace(/\bStandardScaler\b/g, 'standard scaler').replace(/\bGridSearchCV\b/g, 'grid search C V')
  .replace(/\b(\w+)\(([a-z]+), ([a-z]+)\)/g, '$1, with $2 and $3').replace(/\b(show|save|load)\(\)/g, 'the function $1').replace('groupby("team")', 'group by team')
  .replace(/(^|\s)\/(?! \d)(\w*)(?:\/(\w+))?/g, (m, a, b, c) => a + 'slash' + (b ? ' ' + b : '') + (c ? ' slash ' + c : '')).replace(/\bopenpyxl\b/g, 'open pie X L').replace(/\bpathlib\b/g, 'path lib').replace(/\bPyInstaller\b/g, 'pie installer').replace(/\bTkinter\b/g, 'T K inter').replace(/\bmkdir\b/g, 'make dir').replace(/\.?\bjpg\b/g, m => (m[0] === '.' ? ' dot ' : '') + 'jay peg').replace(/\biter_rows\b/g, 'iter rows').replace(/exist_ok=True/g, 'exist O K equals True')
  .replace(/([a-z])\.([a-z])/gi, '$1 dot $2').replace(/\b(\w+)\(([a-z]+)\)/gi, '$1 of $2').replace(/ZeroDivisionError/g, 'zero division error')
  .replace(/(\w)\("(\w+)"\)/g, '$1 of "$2"').replace(/\b([a-z_.]+)\((\d+), (\d+)\)/gi, '$1 $2, $3').replace(/\b(range|append|remove|insert)\((\d+)\)/g, '$1 $2').replace(/\b(str|int)\((\d+)\)/g, '$1 of $2')
  .replace(/(\w)\(\)/g, '$1').replace(/\[(-?\d+):(-?\d+)\]/g, ', $1 to $2,').replace(/\["(\w+)"\]/g, ' $1').replace(/(\w)\[(-?\d+)\]/g, '$1 at index $2')
  .replace(/\*\s*(?=\d)/g, ' times ').replace(/ \* /g, ' times ').replace(/ \/ /g, ' divided by ').replace(/ \+ /g, ' plus ').replace(/>=/g, ' greater than or equal to ').replace(/<=/g, ' less than or equal to ').replace(/!=/g, ' not equals ').replace(/==/g, ' double equals ')
  .replace(/>/g, ' greater than ').replace(/</g, ' less than ').replace(/\+=/g, ' plus equals ').replace(/=/g, ' equals ').replace(/ \+/g, ' plus').replace(/#/g, 'hash').replace(/&/g, 'the and sign').replace(/ \| /g, ' the bar sign ').replace(/@/g, 'at').replace(/%/g, ' percent')
  .replace(/(^|[\s,(])-(?=\d)/g, '$1minus ').replace(/["{}\[\]]/g, '').replace(/_/g, ' ').replace(/\bf-string\b/g, 'f string')
  .replace(/\bnp\b/g, 'N P').replace(/\bis_?na\b/gi, 'is N A').replace(/\bdropna\b/g, 'drop N A').replace(/\bfillna\b/g, 'fill N A').replace(/\bNaN\b/g, 'N, a, N').replace(/\bgroupby\b/g, 'group by')
  .replace(/\bNumPy\b/gi, 'num pie').replace(/\belif\b/g, 'else if').replace(/\blinspace\b/g, 'lin space').replace(/\barange\b/g, 'a range').replace(/\bCSV\b/g, 'C S V').replace(/scikit-learn/g, 'sy kit learn').replace(/\bdf\b/g, 'D F').replace(/\blen\b/g, 'length')
  .replace(/\bFileNotFoundError\b/g, 'file not found error').replace(/([a-z])(Error)\b/g, '$1 $2').replace(/\bDataFrame\b/g, 'data frame').replace(/([a-z])_([a-z])/gi, '$1 $2').replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').trim();
const sentences = t => t.split(/(?<=[.?!])\s+(?=[A-Z0-9"])/);

// The avatars. In each one the eyes (.lids, around 47,40) blink and the mouth (.mouth, around 47,60) moves while the voice speaks.
const eyes = (r = 3.6) => `<g class="lids"><circle cx="38" cy="41" r="${r}" fill="#10273b"/><circle cx="56" cy="41" r="${r}" fill="#10273b"/></g>`;
const mouth = '<ellipse class="mouth" cx="47" cy="59" rx="6" ry="4.5" fill="#8f1f2b"/>', smile = '<path d="M39 57q8 6 16 0" fill="none" stroke="#10273b" stroke-width="2.2" stroke-linecap="round"/>';
const FACES = {
  ana: ['Teacher Ana', `<path d="M20 78V40C20 18 31 9 47 9s27 9 27 31v38Z" fill="#33211a"/><path d="M12 90c2-15 17-19 35-19s33 4 35 19Z" fill="#1f8a8c"/><path d="M39 62h16v10q-8 8-16 0Z" fill="#b87a50"/><ellipse cx="47" cy="44" rx="20" ry="23" fill="#d29a6c"/><path d="M27 42C27 24 35 18 47 18s20 6 20 24C62 38 58 31 55 27 48 34 36 36 27 42Z" fill="#33211a"/><path d="M33 34q5-3 9 0M52 34q5-3 9 0" fill="none" stroke="#33211a" stroke-width="2" stroke-linecap="round"/>${eyes()}<circle cx="38" cy="41" r="7.5" fill="none" stroke="#10273b" stroke-width="2"/><circle cx="56" cy="41" r="7.5" fill="none" stroke="#10273b" stroke-width="2"/><path d="M45.5 41h3" stroke="#10273b" stroke-width="2"/>${smile}${mouth}`],
  ben: ['Teacher Ben', `<path d="M12 90c2-15 17-19 35-19s33 4 35 19Z" fill="#f2f5f8"/><path d="M39 62h16v10q-8 8-16 0Z" fill="#a96c45"/><path d="M43 75h8l3 15H40Z" fill="#c93338"/><circle cx="27" cy="45" r="5" fill="#c58a5e"/><circle cx="67" cy="45" r="5" fill="#c58a5e"/><ellipse cx="47" cy="44" rx="20" ry="23" fill="#c58a5e"/><path d="M27 44Q26 20 47 19 68 20 67 44Z" fill="#c58a5e"/><path d="M26 40C24 20 34 12 49 12c14 0 21 10 19 28-3-4-4-8-5-12-10 2-22 1-30-3-3 4-5 9-7 15Z" fill="#1d1a1a"/><path d="M32 34h10M52 34h10" stroke="#1d1a1a" stroke-width="2.8" stroke-linecap="round"/>${eyes()}${smile}${mouth}`],
  robot: ['Robot', `<path d="M47 16V7" stroke="#8aa0b4" stroke-width="4"/><circle cx="47" cy="7" r="5" fill="#c93338"/><rect x="9" y="36" width="8" height="18" rx="4" fill="#8aa0b4"/><rect x="77" y="36" width="8" height="18" rx="4" fill="#8aa0b4"/><rect x="16" y="16" width="62" height="58" rx="14" fill="#c9d6e2" stroke="#6d8499" stroke-width="2.5"/><path d="M28 90V78h38v12Z" fill="#8aa0b4"/><rect x="24" y="27" width="46" height="26" rx="10" fill="#10273b"/><g class="lids"><circle cx="37" cy="40" r="6" fill="#58d6e8"/><circle cx="57" cy="40" r="6" fill="#58d6e8"/></g><path d="M38 61h18" stroke="#10273b" stroke-width="3" stroke-linecap="round"/>${mouth}`],
  owl: ['Owl', `<path d="M17 34 20 12l14 8h26l14-8 3 22v32c0 14-12 22-30 22S17 80 17 66Z" fill="#8a5a34"/><path d="M28 66q19-14 38 0v8q-6 10-19 10T28 74Z" fill="#e8c99a"/><g class="lids"><circle cx="35" cy="40" r="13" fill="#fff"/><circle cx="59" cy="40" r="13" fill="#fff"/><circle cx="36" cy="41" r="6" fill="#10273b"/><circle cx="58" cy="41" r="6" fill="#10273b"/></g><path d="M41 50h12l-6 11Z" fill="#f2a63b"/><ellipse class="mouth" cx="47" cy="60" rx="5" ry="4.5" fill="#8f1f2b"/>`],
  snake: ['Snake', `<path d="M20 90C14 70 34 74 38 58" fill="none" stroke="var(--snake)" stroke-width="22" stroke-linecap="round"/><ellipse cx="47" cy="46" rx="33" ry="27" fill="var(--snake)"/><ellipse cx="47" cy="59" rx="22" ry="11" fill="var(--belly)"/><g class="lids"><circle cx="35" cy="40" r="9" fill="#fff"/><circle cx="60" cy="40" r="9" fill="#fff"/><circle cx="37" cy="41" r="4" fill="#10273b"/><circle cx="62" cy="41" r="4" fill="#10273b"/></g><path d="M44 40h7M26 38l-8-3M69 38l8-3" stroke="#10273b" stroke-width="2.5"/><circle cx="35" cy="40" r="10.5" fill="none" stroke="#10273b" stroke-width="2.5"/><circle cx="60" cy="40" r="10.5" fill="none" stroke="#10273b" stroke-width="2.5"/><path d="M37 58q10 6 20 0" fill="none" stroke="#10273b" stroke-width="2.5" stroke-linecap="round"/><ellipse class="mouth" cx="47" cy="60" rx="9" ry="6" fill="#8f1f2b"/><path d="M47 5L83 17 47 29 11 17Z" fill="#10273b" stroke="#fff" stroke-width="1.5"/><path d="M76 19v14" stroke="#c93338" stroke-width="3" stroke-linecap="round"/>`]
};
const who = () => FACES[opt.face] ? opt.face : 'ana', face = () => `<svg class="prof" viewBox="0 0 90 90" aria-hidden="true">${FACES[who()][1]}</svg>`;

const synth = window.speechSynthesis, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = q => document.querySelector(q);
let opt = { voice: '', rate: '1', face: 'ana' }; try { opt = { ...opt, ...JSON.parse(localStorage.getItem('py2ds-voice')) } } catch {}
const keep = () => { try { localStorage.setItem('py2ds-voice', JSON.stringify(opt)) } catch {} };
let offline = false; // set when an online voice fails, so a voice stored on the PC takes over
const human = v => /natural/i.test(v.name) ? 0 : /google/i.test(v.name) ? 1 : 2, accent = v => (v.name.match(/\(([^()]+)\)$/)?.[1] || '').replace('United States', 'US').replace('United Kingdom', 'UK').replace(' SAR', '');
const label = v => { const a = /^natural$/i.test(accent(v)) ? '' : accent(v); return v.name.replace(/^Microsoft /, '').replace(/ Online \(Natural\)/, '').replace(/ Multilingual/, ' 2').replace(/ - English.*$/, '') + (a ? ', ' + a : '') + (human(v) ? '' : ' (natural)') };
const voices = () => { const V = (synth?.getVoices() || []).filter(v => /^en/i.test(v.lang)), L = V.filter(v => v.localService); return (offline && L.length ? L : V).sort((a, b) => human(a) - human(b) || accent(a).localeCompare(accent(b)) || a.name.localeCompare(b.name)) };
const pick = () => { const V = voices(); return V.find(v => v.voiceURI === opt.voice) || V.find(v => /\b(Ava|Aria|Jenny)\b.*natural/i.test(v.name)) || V.find(v => /natural/i.test(v.name) && /en-US/i.test(v.lang)) || V.find(v => /natural|google us/i.test(v.name)) || V.find(v => v.localService && /zira/i.test(v.name)) || V[0] };

let token = 0, utter = null, timer = null, clock = null;
function hush() { token++; clearTimeout(timer); clearTimeout(clock); synth?.cancel(); document.body.classList.remove('talking') }
// Speak one sentence. A watchdog moves on if the browser never reports the end; without a voice, the subtitle stays for reading time.
// told(share) reports how far the sentence is, from 0 to 1. Some voices do not report words, so then it is estimated from the time.
function speak(text, then, told) {
  const my = token, t = speakable(text), rate = +opt.rate, ms = Math.max(1500, t.length * 75 / rate), v = pick();
  let over = false; const end = () => { if (over || my !== token) return; over = true; clearTimeout(clock); document.body.classList.remove('talking'); then() };
  let heard = false; const count = () => { const t0 = performance.now(); told?.(0); const beat = setInterval(() => { if (over || heard || my !== token) return clearInterval(beat); told?.(Math.min(1, (performance.now() - t0) / (t.length * 65 / rate))) }, 120) };
  if (!synth || !v) { count(); clock = setTimeout(end, ms); return }
  utter = new SpeechSynthesisUtterance(t); utter.voice = v; utter.lang = v.lang; utter.rate = rate; utter.pitch = 1.05;
  let began = false; const asked = performance.now();
  utter.onstart = () => { if (my !== token) return; began = true; document.body.classList.add('talking'); count() };
  utter.onboundary = e => { if (my !== token || e.name === 'sentence') return; heard = true; told?.(e.charIndex / t.length) };
  // A phone without a working voice may say "finished" at once. Then keep the sentence on the screen long enough to read it.
  utter.onend = () => { const rest = ms - (performance.now() - asked); if (began || rest <= 0) return end(); if (over || my !== token) return; clearTimeout(clock); count(); clock = setTimeout(end, rest) }; utter.onerror = e => { if (over || my !== token) return; if (!v.localService && !offline && !/interrupted|cancel|not-allowed/.test(e.error) && synth.getVoices().some(x => x.localService && /^en/i.test(x.lang))) { over = true; clearTimeout(clock); offline = true; fill(); return speak(text, then, told) } if (!/interrupted|cancel/.test(e.error)) { clearTimeout(clock); clock = setTimeout(end, ms) } };
  clock = setTimeout(end, ms * 2.2 + 5000);
  synth.speak(utter);
}

/* ---------- the pointing hand ---------- */
// It shows which code line, picture or word the teacher is talking about. aim() gives the place of the fingertip in the window.
const hand = document.createElement('div'); hand.id = 'hand'; hand.setAttribute('aria-hidden', 'true');
hand.innerHTML = '<svg viewBox="0 0 58 74"><rect x="16" y="56" width="30" height="16" rx="4" fill="#1f8a8c" stroke="#10273b" stroke-width="2.5"/><path d="M17 33V7a5.500 5.500 0 0 1 11 0v17c1-4 9-4 9.500 1 1.500-3 8-2 8.500 2 2.500-2 7 0 7 4v11c0 10-6 16-15 16h-6c-7 0-11-3-14-9L6 38c-2-5 4-9 8-5Z" fill="#fff" stroke="#10273b" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 24v10M37.500 26v8M46 28v7" stroke="#10273b" stroke-width="2" stroke-linecap="round"/></svg>';
document.body.append(hand);
let aim = null, tip = null, frame = 0, then0 = 0;
function point(f) { aim = f; if (!f) { hand.classList.remove('on'); tip = null } else if (!frame) { then0 = performance.now(); frame = requestAnimationFrame(follow) } }
const seen = p => !!p && p.x >= 0 && p.x <= innerWidth && p.y > 0 && p.y < innerHeight - bar.offsetHeight - 8;
function follow(now) {
  if (!aim) { frame = 0; return } frame = requestAnimationFrame(follow);
  const p = aim(), on = seen(p); hand.classList.toggle('on', on);
  if (!on) { tip = null; then0 = now; return }
  const goal = { x: p.x + scrollX, y: p.y + scrollY, a: p.left ? -90 : -14 }, k = calm || !tip ? 1 : 1 - Math.exp((then0 - now) / 130); then0 = now;
  tip = tip ? { x: tip.x + (goal.x - tip.x) * k, y: tip.y + (goal.y - tip.y) * k, a: tip.a + (goal.a - tip.a) * k } : goal;
  hand.style.transform = `translate(${tip.x - scrollX}px,${tip.y - scrollY}px) rotate(${tip.a}deg)`;
}
const under = el => () => { const r = el.getBoundingClientRect(); return el.isConnected && r.width ? { x: r.left + r.width / 2, y: r.bottom - Math.min(8, r.height / 4) } : null };
// The end of a code line, but never outside the code box, which can scroll sideways.
const lineEnd = el => () => { const g = document.createRange(); g.selectNodeContents(el); const r = g.getBoundingClientRect(), b = el.closest('pre').getBoundingClientRect(); return el.isConnected ? { x: Math.max(b.left + 40, Math.min(r.right + 6, b.right - 56)), y: r.top + r.height / 2, left: true } : null };
// Follows the words of a sentence that is written on the page. Gives null when the sentence is not there.
function words(el, s) {
  if (!el) return null; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), parts = []; let all = '';
  while (w.nextNode()) if (!w.currentNode.parentElement.closest('button,select')) { parts.push([all.length, w.currentNode]); all += w.currentNode.data }
  const from = [s, s.replace(/[.?!]$/, '')].map(x => x ? all.indexOf(x) : -1).find(x => x >= 0); if (from === undefined) return null;
  return share => () => {
    let i = Math.min(from + s.length - 2, from + Math.floor(share * s.length)); while (i > from && /\s/.test(all[i])) i--;
    const [start, node] = parts.findLast(([k]) => k <= i) || parts[0]; let a = Math.min(i - start, node.length - 1), b = a; if (!node.isConnected || a < 0) return null;
    while (a > 0 && /\S/.test(node.data[a - 1])) a--; while (b < node.length && /\S/.test(node.data[b])) b++;
    const g = document.createRange(); g.setStart(node, a); g.setEnd(node, b); const r = g.getClientRects()[0]; return r ? { x: r.left + r.width / 2, y: r.bottom - 2 } : null;
  };
}
// Where the hand goes during one sentence about the animation: the code line first, then each picture when its name is said.
function places(s, first) {
  const out = [], put = (at, spot) => out.push({ at, spot }), code = [...document.querySelectorAll('.code .ln.on')], low = s.toLowerCase();
  const said = t => { t = t.trim().toLowerCase(); if (t.length < 2 && !/\d/.test(t)) return -1; const m = new RegExp('(?<![\\w.])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\w])').exec(low); return m ? m.index / s.length : -1 };
  if (first || /\bline\b/i.test(s)) code.forEach((e, k) => put(k * .4 / code.length, lineEnd(e)));
  const N = [...document.querySelectorAll('.stage .nd:not(.gone):not(.zone)')], hot = N.some(e => e.matches('.hot,.good,.bad') && !e.matches('.lab')),
    named = N.filter(e => !hot || !e.matches('.lab')).map(e => [e, said(e.textContent)]).filter(x => x[1] >= 0); // a small label only counts when nothing is highlighted
  named.forEach(([e, i]) => put(Math.max(i, first && code.length ? .3 : 0), under(e)));
  if (!named.length) { const H = N.filter(e => e.matches('.hot,.good,.bad') && !e.matches('.lab')).slice(0, 4), from = first && code.length ? .4 : 0; H.forEach((e, k) => put(from + k * (.95 - from) / H.length, under(e))) }
  const o = document.querySelector('#out'), pr = low.search(/\bprint|\bscreen\b|\boutput\b/); if (o?.textContent.trim() && pr >= 0) put(Math.max(.6, pr / s.length), () => { const r = o.getBoundingClientRect(); return { x: r.left + Math.min(70, r.width / 2), y: Math.min(r.top + 34, r.bottom - 4) } });
  if (!out.length) { // nothing is highlighted yet, so show what is waiting: the pictures, or else the first line of code
    const W = N.filter(e => !e.matches('.lab')).slice(0, first ? 4 : 1), l = code[0] || document.querySelector('.code .ln');
    W.forEach((e, k) => put(k * .9 / W.length, under(e))); if (!W.length && l) put(0, lineEnd(l));
  }
  return out.sort((a, b) => a.at - b.at).filter((x, i, L) => !i || x.at - L[i - 1].at > .02 || x.at !== L[i - 1].at);
}
// Gives the function that moves the hand while the sentence is spoken.
function guide(s, el, first) {
  if (!el) return point(null), null;
  if (el.matches('.player')) { const L = places(s, first); if (!L.length) return null; let now = -1; return share => { const k = Math.max(0, L.findLastIndex(x => x.at <= share)); if (k !== now) { now = k; point(() => { for (const x of [...L.slice(k), ...L.slice(0, k)]) { const p = x.spot(); if (seen(p)) return p } for (const e of document.querySelectorAll('.stage .nd:not(.gone)')) { const r = e.getBoundingClientRect(), p = { x: r.left + r.width / 2, y: Math.min(r.top + 34, r.bottom - 2) }; if (seen(p)) return p } return null }) } /* long code can be outside a small screen, so take the next thing in view */ } }
  if (el.matches('#ed')) { const L = [{ at: 0, spot: () => { const r = el.getBoundingClientRect(); return { x: r.left + 60, y: r.top + 34 } } }]; document.querySelectorAll('#run,#hint').forEach(b => { const i = s.indexOf(b.textContent); if (i >= 0) L.push({ at: i / s.length, spot: under(b) }) }); return share => point(L.findLast(x => x.at <= share).spot) }
  const w = words(el, s); if (!w) { const g = el.matches('h1') ? el : el.querySelector('h2,h3,p') || el; return () => point(() => { const r = g.getBoundingClientRect(); return { x: r.left + Math.min(90, r.width / 2), y: r.bottom - 4 } }) }
  if (!first) { const p = w(0)(), room = innerHeight - bar.offsetHeight; if (p && (p.y > room - 40 || p.y < 30)) scrollBy({ top: p.y - room / 2, behavior: calm ? 'auto' : 'smooth' }) }
  return share => point(w(calm ? 0 : share));
}
// Without the voice: the hand also shows the step after a click on Play, Next or Back.
let touched = false, idle = null;
addEventListener('course:step', () => {
  if (running || !touched) return; const p = $('.player'), s = $('#say').textContent, go = guide(s, p, true), t0 = performance.now(), ms = Math.min(3600, +$('#speed').value * .85), my = ++idle; if (!go) return; go(0);
  const beat = setInterval(() => { const x = (performance.now() - t0) / ms; if (my !== idle || running || !p.isConnected) return clearInterval(beat); if (x <= 1) go(x); if (x > 3) { clearInterval(beat); point(null) } }, 100);
});

let plan = [], at = 0, line = 0, running = false, sound = false, lit = null;
const bar = document.createElement('section'); bar.id = 'teacher'; bar.hidden = true; bar.setAttribute('aria-label', 'Teacher');
bar.innerHTML = `${face()}<div><p id="sub"></p><div class="row"><button class="main" id="tpause">Pause</button><button id="tback">Back</button><button id="tskip">Skip</button><button id="tstop">Stop</button><span id="tpos"></span></div></div>`;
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
  const S = sentences(p.text), my = token, told = guide(S[line], p.el?.(), line === 0); told?.(0);
  $('#sub').textContent = S[line];
  speak(S[line], () => {
    if (++line < S.length) return play();
    if (p.think) { $('#sub').textContent = S.at(-1) + ' Think about it...'; bar.classList.add('think') }
    timer = setTimeout(() => { if (my !== token) return; bar.classList.remove('think'); line = 0; at++; at < plan.length ? play() : finish() }, p.think ? 4500 : 450);
  }, told);
}
const pause = () => { hush(); bar.classList.remove('think'); running = false; line = Math.min(line, sentences(plan[at]?.text || '').length - 1); show() };
const jump = d => { bar.classList.remove('think'); at = Math.max(0, at + d); line = 0; at < plan.length ? play() : finish() };
function close() { hush(); bar.classList.remove('think'); running = false; light(null); point(null); bar.hidden = true; document.body.classList.remove('taught') }
function finish() { close(); $('#teach')?.replaceChildren('Teach me again') }
function start(p) { close(); if (!p.length) return; plan = p; at = line = 0; sound = true; bar.hidden = false; document.body.classList.add('taught'); play() }

function lessonPlan(i) {
  const l = course.PAGES[i], T = l.teach || (l === course.FINAL ? TEACH.at(-1) : TEACH[course.LESSONS.filter(x => !x.teach).indexOf(l)]) /* newer lessons bring their own words */, h1 = () => $('h1'), out = [{ text: T.open, el: h1 }, { text: l.intro, el: h1 }];
  if (l.steps) {
    const player = () => $('.player');
    l.steps.forEach((st, k) => {
      if (T.ask[k]) out.push({ text: T.ask[k], el: player, block: 'start', think: true, act: () => course.player.go(k - 1) });
      out.push({ text: (k ? '' : 'Let us watch it run. ') + st.say, el: player, block: 'start', act: () => course.player.go(k) });
    });
    l.notes.forEach(([h, p], k) => out.push({ text: `${k ? '' : 'Here are some things that are good to know. '}${h}${/[?!.]$/.test(h) ? '' : '.'} ${p}`, el: () => document.querySelectorAll('.three>div')[k] }));
    out.push({ text: 'Now watch out for this common mistake. ' + l.mistake[1], el: () => $('.err') });
  }
  out.push({ text: T.close }, l.db ? { text: 'Now it is your turn. Follow the steps on your computer, answer the questions, and finish the challenge. I will read the feedback to you.', el: () => $('#pc') || $('#tally') }
    : { text: 'Now it is your turn. Answer the questions, then write your own program. I will read the feedback to you.', el: () => $('#tally') });
  return out;
}

function mount() {
  close(); sound = touched = false; const iv = !!$('#interview'), k = course.page, box = document.createElement('div'); box.className = 'teachbox';
  box.innerHTML = `${iv ? '' : face()}<div><div class="row">${iv ? '' : `<button class="main" id="teach">${course.talk ? course.talk.label || 'Teach me this step' : k ? 'Teach me this lesson' : 'Meet your teacher'}</button>`}<span class="pair"><label for="tv">Voice</label><select id="tv"></select></span><span class="pair"><label for="tr">Pace</label><select id="tr"><option value="0.8">Slower</option><option value="1">Normal</option><option value="1.2">Faster</option></select></span><span class="pair"><label for="ta">Teacher</label><select id="ta">${Object.entries(FACES).map(([id, [name]]) => `<option value="${id}">${name}</option>`).join('')}</select></span></div><p id="tnote"></p></div>`;
  $('.top')?.append(box) ?? 0; if (!k && !iv) { const c = $('.hero>div>div'); c.append(box) }
  if (!iv) $('#teach').onclick = () => start(course.talk ? course.talk() : k ? lessonPlan(k - 1) : [{ text: HOME, el: () => $('h1') }]);
  $('#ta').value = who(); $('#ta').onchange = e => { opt.face = e.target.value; keep(); document.querySelectorAll('.prof').forEach(x => x.outerHTML = face()) };
  $('#tr').value = opt.rate; $('#tr').onchange = e => { opt.rate = e.target.value; keep(); if (running) play() };
  $('#tv').onchange = e => { opt.voice = e.target.value; keep(); if (running) play(); else { hush(); speak('Hello, I will be your teacher.', () => {}) } };
  fill();
  if (iv) return course_interview.ready();
  document.querySelectorAll('.q').forEach(addListen);
}
function fill() {
  const s = $('#tv'); if (!s) return; const V = voices(), cur = pick();
  s.replaceChildren(...V.map(v => new Option(label(v), v.voiceURI, false, v === cur)));
  s.disabled = !V.length; $('#tnote').textContent = V.length ? (offline ? 'The online voice could not be reached, so a voice from your computer is reading. Reload the page to try again.' : V.some(v => /natural/i.test(v.name)) ? '' : 'Your browser has only a few voices. For many more, with Filipino voices too, open this page in Microsoft Edge on a computer.') : 'This browser has no English voice, so the teacher will use subtitles only.';
}
function addListen(box) {
  if (box.querySelector('.listen')) return; const p = box.firstElementChild; if (!p) return;
  const b = document.createElement('button'); b.className = 'listen'; b.textContent = 'Listen';
  b.onclick = () => { if (running) pause(); hush(); sound = true;
    const o = [...box.querySelectorAll('.opt')].map(x => x.textContent), code = box.querySelector('.snip');
    const O = [...box.querySelectorAll('.opt')], q = p.textContent.replace(/^\d+\. /, '');
    read([q].concat(o.length && !code ? o.map((x, i) => `${i ? '' : 'The choices are: '}${x}.`) : []), [words(p, q), ...O.map(x => () => under(x))]) };
  p.after(b);
}
// show[i], if given, tells where the hand points while list[i] is read.
const read = (list, show = []) => { const [a, ...r] = list, f = show[0], told = f ? x => point(f(x)) : null; if (told) told(0); else point(null); if (a) speak(a, () => read(r, show.slice(1)), told) };

$('#tpause').onclick = () => running ? pause() : play();
$('#tback').onclick = () => jump(-1); $('#tskip').onclick = () => jump(1);
$('#tstop').onclick = () => { close(); sound = false; $('#teach')?.focus() };
// Using the animation buttons by hand pauses the teacher, so the two never fight over the step.
document.addEventListener('click', e => { if (!e.target.closest('#play,#next,#back')) return; touched = true; if (running) pause() }, true);
// Read feedback aloud once the learner has used the voice on this page.
let last = '';
new MutationObserver(ms => {
  document.querySelectorAll('.q').forEach(addListen);
  if (!sound || running) return;
  for (const m of ms) { const f = (m.target.closest ? m.target : m.target.parentElement)?.closest('.fb') || [...m.addedNodes].find(x => x.matches?.('.fb.yes,.fb.no'));
    if (f?.matches('.yes,.no') || (f && f.closest('.q') && f.textContent)) { let t = f.textContent; if (/^Python stopped/.test(t) && !pick()?.localService) t = 'Python stopped. Read the message on the screen.'; if (course.sql && /^Not yet/.test(t) && !pick()?.localService) t = 'Not yet. Read the message on the screen.'; /* an error can quote the learner's own words, and online voices are made elsewhere */ if (t && t !== last) { last = t; hush(); read(sentences(t)); setTimeout(() => last = '', 300) } return } }
}).observe($('#app'), { childList: true, subtree: true });
synth?.addEventListener?.('voiceschanged', fill);
addEventListener('course:page', mount); addEventListener('pagehide', hush);
window.teacher = { get face() { return face() }, hush, local: () => !!pick()?.localService, tell: t => { hush(); read(sentences(t)) }, lessonPlan, speakable, sentences, TEACH, HOME };
mount();
}
