// Lessons 10 to 13 (tuples and sets, modules, files and JSON, classes) come after Errors. Lesson 19 (databases) comes after Dates.
{
const W3 = 'https://www.w3schools.com/python/';

/* ---------- TUPLES AND SETS ---------- */
const tup = (c = '') => [n('ht', 'student', 15, 10, 'lab'), n('t0', '"Ana"', 15, 26, c, 20), n('t1', '12', 36, 26, c, 14)];
const nm = (c = '') => [n('hn', 'name', 64, 10, 'lab'), n('ha', 'age', 86, 10, 'lab'), n('n0', '"Ana"', 64, 26, c, 20), n('n1', '12', 86, 26, c, 14)];
const ent = (c = {}) => [n('he', 'entries', 12, 46, 'lab'), ...['Ben', 'Ana', 'Ben', 'Carla'].map((t, i) => n('e' + i, t, [32, 50, 68, 88][i], 46, c[i] || '', 16))];
const SET = (c = {}) => [n('zs', 'unique', 52, 79, 'zone', 78, 32), ...['Ana', 'Ben', 'Carla'].map((t, i) => n('u' + i, t, 28 + i * 24, 81, c[i] || '', 18))];
const tuples = {
  name: 'Tuples and sets', title: 'Tuples stay fixed, sets stay unique', stage: 'Core Python',
  intro: 'You know lists and dictionaries. Python has two more boxes for values. A tuple is like a list that cannot change. A set keeps only one copy of each value, so it is the quickest way to remove duplicates.',
  code: 'student = ("Ana", 12)\nname, age = student\nprint(name)\n\nentries = ["Ben", "Ana", "Ben", "Carla"]\nunique = set(entries)\nunique.add("Ana")\nprint(len(unique))',
  steps: [
    s(1, 'Round brackets make a tuple. This one keeps a name and an age together, and nobody can change it by accident.', tup('hot')),
    s(2, 'Two names on the left take the two values, in the same order. This is called unpacking.', [...tup(), ...nm('hot')], '', [['a', 26, 26, 53, 26], ['b', 44, 26, 78, 26]]),
    s(3, 'Now name is a normal variable with the text Ana.', [...tup(), ...nm('good')], 'Ana'),
    s(5, 'Here is a normal list of people who entered a room. Ben came in twice.', [...tup(), ...nm(), ...ent({ 0: 'hot', 2: 'hot' })], 'Ana'),
    s(6, 'set() keeps one copy of each name. The second Ben is left out.', [...tup(), ...nm(), ...ent({ 2: 'bad' }), ...SET({ 0: 'good', 1: 'good', 2: 'good' })], 'Ana'),
    s(7, 'add() puts a value in a set. But Ana is already there, so nothing changes, and there is no error.', [...tup(), ...nm(), ...ent(), ...SET({ 0: 'hot' })], 'Ana'),
    s(8, 'Four entries, but only three different people.', [...tup(), ...nm(), ...ent(), ...SET({ 0: 'good', 1: 'good', 2: 'good' })], 'Ana\n3')
  ],
  notes: [
    ['A function can return two values', 'Put a comma between them, and Python sends back a tuple. You can unpack it right away.', 'def smallest_and_largest(numbers):\n    return min(numbers), max(numbers)\n\nlow, high = smallest_and_largest([7, 2, 9])\nprint(low, high)'],
    ['Compare two groups', 'The sign & keeps what is in both sets. The sign | joins them. A minus keeps what is only in the first one.', 'monday = {"Ana", "Ben"}\ntuesday = {"Ben", "Carla"}\nprint(monday & tuesday)\nprint(monday - tuesday)\nprint(len(monday | tuesday))'],
    ['A set has no order', 'You cannot ask a set for its first item. Use sorted() to get a list in order. For an empty set, write set(), because empty curly brackets make a dictionary.', 'names = {"Carla", "Ana", "Ben"}\nprint(sorted(names))\nempty = set()\nprint(len(empty))']
  ],
  mistake: ['point = (3, 4)\npoint[0] = 5', 'A tuple cannot change, so Python stops with a TypeError. Make a new tuple, or use a list when the values must change.'],
  teach: { open: 'Think of your date of birth. The day, the month and the year belong together, and they never change. That is a tuple. Now think of a guest list at a door. However often you walk in, your name counts only once. That is a set.',
    ask: { 4: 'Ben is in the list twice. How many times do you think he will be in the set?', 5: 'Ana is already in the set. What will happen if we add her again?' },
    close: 'Use a list when things change, a tuple when they belong together and stay the same, and a set when you care only about different values.' },
  qs: [
    { t: 'out', q: 'What does this print?', code: 'values = [4, 4, 7, 4]\nprint(len(set(values)))', a: '2', why: 'The set keeps one 4 and one 7.' },
    { t: 'mc', q: 'Students scan a card at the library door. Some scan many times a day. You want to know how many different students came. What fits best?', o: ['A set of student numbers', 'A list of student numbers', 'A tuple of student numbers', 'One long string'], a: 0, why: 'A set keeps each number only once, so its length is the answer.' },
    { t: 'mc', q: 'What happens here?', code: 'sizes = (1, 2)\nsizes.append(3)', o: ['sizes becomes (1, 2, 3)', 'An error', 'sizes becomes [1, 2, 3]', 'Nothing'], a: 1, why: 'A tuple cannot change, so it has no append. Python stops with an AttributeError.' },
    { t: 'fill', q: 'Fill the blank with one sign, so this prints only what is in both sets.', code: 'a = {"pen", "book"}\nb = {"book", "bag"}\nprint(a ___ b)', a: ['&'], exp: "{'book'}", why: '& keeps the values that are in both sets.' },
    { t: 'out', q: 'What does this print?', code: 'first, second = ("red", "blue")\nprint(second)', a: 'blue', why: 'Unpacking goes from left to right, so second gets the second value.' }
  ],
  task: { q: 'Two clubs wrote down their members, and some names were written twice. Make a sorted list named both with the people who are in both clubs. Store the number of different people in the two clubs together in a variable named total. Print both and total.', start: 'chess = ["Ana", "Ben", "Carla", "Ben"]\nmusic = ["Dan", "Carla", "Ana", "Dan"]\n\n', hint: 'Turn each list into a set first. Then use sorted(c & m) and len(c | m).',
    sol: 'chess = ["Ana", "Ben", "Carla", "Ben"]\nmusic = ["Dan", "Carla", "Ana", "Dan"]\n\nc = set(chess)\nm = set(music)\nboth = sorted(c & m)\ntotal = len(c | m)\nprint(both)\nprint(total)',
    check: 'b=ns.get("both")\nassert b is not None, "Store the names that are in both clubs in a list named both."\nassert isinstance(b,list), "both should be a list. sorted() turns a set into a list."\nassert b==["Ana","Carla"], "both should be [\'Ana\', \'Carla\'], but it is %r." % (b,)\nassert ns.get("total")==4, "total should be 4 different people, but it is %r." % (ns.get("total"),)\nassert "Carla" in out and "4" in out, "Remember to print both and total."' }
};

/* ---------- MODULES ---------- */
const Zp = n('zp', 'Your program', 25, 50, 'zone', 44, 88), Zm = (t, c = '') => [n('m' + t, t, 76, t === 'math' ? 24 : 66, c, 30)], tool = (id, t, y, c = '') => n(id, t, 76, y, c || 'lab');
const mods = {
  name: 'Modules', title: 'Modules are ready-made tools', stage: 'Core Python',
  intro: 'You do not have to write everything yourself. A module is a file full of finished functions, and Python comes with many of them. With import, you open the toolbox that you need.',
  code: 'import math\nimport random\n\nteams = math.ceil(25 / 4)\nprint(teams)\n\nrandom.seed(1)\ndice = random.randint(1, 6)\nprint(dice)',
  steps: [
    s(1, 'import math opens the toolbox for maths. Your program can now use everything inside it.', [Zp, ...Zm('math', 'hot')], '', [['a', 60, 24, 48, 24, 'hotline']]),
    s(2, 'The second toolbox is random. It is good for games, tests and lucky draws.', [Zp, ...Zm('math'), ...Zm('random', 'hot')], '', [['b', 60, 66, 48, 66, 'hotline']]),
    s(4, 'There are 25 students with 4 in each team, and 25 divided by 4 is 6.25. ceil() rounds up, so nobody is left out.', [Zp, ...Zm('math', 'hot'), tool('ce', 'ceil()', 40, 'hot'), ...Zm('random'), n('x', '6.25', 25, 26, '', 22)], '', [['a', 66, 40, 37, 27, 'hotline']]),
    s(5, 'The answer is 7 teams. Notice the form: first the module, then a dot, then the function.', [Zp, ...Zm('math'), tool('ce', 'ceil()', 40), ...Zm('random'), n('x', 'teams = 7', 25, 26, 'good', 32)], '7'),
    s(7, 'seed() sets the starting point for random. With the same seed you get the same numbers again, which helps when you test. Leave it out of a real game.', [Zp, ...Zm('math'), tool('ce', 'ceil()', 40), ...Zm('random', 'hot'), n('x', 'teams = 7', 25, 26, '', 32)], '7'),
    s(8, 'randint(1, 6) picks a whole number from 1 to 6. Both ends are included, just like on a real dice.', [Zp, ...Zm('math'), tool('ce', 'ceil()', 40), ...Zm('random'), tool('ri', 'randint()', 82, 'hot'), n('x', 'teams = 7', 25, 26, '', 32), n('d', '2', 25, 62, 'hot', 14)], '7', [['b', 64, 82, 33, 64, 'hotline']]),
    s(9, 'This time the dice shows 2.', [Zp, ...Zm('math'), tool('ce', 'ceil()', 40), ...Zm('random'), tool('ri', 'randint()', 82), n('x', 'teams = 7', 25, 26, '', 32), n('d', 'dice = 2', 25, 62, 'good', 30)], '7\n2')
  ],
  notes: [
    ['Three ways to import', 'You can import the whole module, take one function from it, or give it a short name. The short names np and pd are used everywhere in data science.', 'import math\nfrom math import sqrt\nimport statistics as st\n\nprint(math.floor(7.9))\nprint(sqrt(16))\nprint(st.median([1, 5, 30]))'],
    ['Useful random tools', 'choice() picks one item. sample() picks several different items. shuffle() mixes a list that you already have.', 'import random\n\nnames = ["Ana", "Ben", "Carla", "Dan"]\nprint(random.choice(names))\nprint(random.sample(names, 2))\nrandom.shuffle(names)\nprint(names)'],
    ['Where modules come from', 'Some come with Python. Others, such as pandas, you install once with pip. And every file you write is a module too: a file named tools.py can be used with import tools.', '# In PowerShell, only once:\n#   python -m pip install pandas\n\nimport datetime  # comes with Python\nday = datetime.date(2027, 6, 12)\nprint(day.year)\nprint(day.strftime("%A"))'],
    ['A separate box for each project', 'Two projects may need different versions of the same module. A virtual environment keeps them apart. You make it once in the folder of your project, and then use the Python inside it.', '# In PowerShell, in your project folder:\n#   python -m venv .venv\n#   .venv\\Scripts\\python.exe -m pip install pandas\n#   .venv\\Scripts\\python.exe my_program.py\nprint("These lines are for PowerShell, not for Python.")']
  ],
  mistake: ['# This file is saved as random.py\nimport random\nprint(random.randint(1, 6))', 'Python finds your own random.py first and imports that, so randint is missing and you get an AttributeError. Never give your file the name of a module. Call it dice.py instead.'],
  teach: { open: 'When you need a ladder, you do not build one. You borrow one from a neighbour who has a whole shed of tools. Python has such a shed, and every toolbox in it is a module.',
    ask: { 2: 'Each team has 4 students, and there are 25 students. How many teams do we need, so that nobody is left out?', 5: 'We ask for a number from 1 to 6. Could the answer be 6?' },
    close: 'Before you write something difficult, check whether a module already does it. Import it at the top, then write the module, a dot, and the function.' },
  qs: [
    { t: 'mc', q: 'Your program starts with import math. How do you calculate a square root?', o: ['sqrt(16)', 'math.sqrt(16)', 'math(sqrt, 16)', 'import sqrt(16)'], a: 1, why: 'After import math, every tool is used with the name of the module and a dot in front.' },
    { t: 'mc', q: 'Which number can random.randint(1, 6) never give you?', o: ['0', '1', '3', '6'], a: 0, why: 'randint includes both ends, so you can get 1, 6 and everything between them.' },
    { t: 'fill', q: 'Fill the blank so this prints 9.0.', code: 'from ___ import sqrt\nprint(sqrt(81))', a: ['math'], exp: '9.0', why: 'sqrt lives in the math module. With from, you can use it without the prefix.' },
    { t: 'order', q: '50 eggs go into boxes of 12. Build a program that prints how many boxes you need.', lines: ['import math', 'boxes = math.ceil(50 / 12)', 'print(boxes)'], exp: '5', why: 'Import first. Then ceil() rounds 4.17 up to 5.' }
  ],
  task: { q: 'Write a function roll(count) that throws that many dice. It returns a list of random whole numbers from 1 to 6. So roll(5) returns five numbers. Do not use seed(), because every game must be different.', start: 'import random\n\ndef roll(count):\n    # your code here\n    pass\n\nprint(roll(5))', hint: 'Start with an empty list. Use for i in range(count): and append random.randint(1, 6) each time.',
    sol: 'import random\n\ndef roll(count):\n    dice = []\n    for i in range(count):\n        dice.append(random.randint(1, 6))\n    return dice\n\nprint(roll(5))',
    check: 'f=ns.get("roll")\nassert callable(f), "Define a function named roll."\na=f(5)\nassert isinstance(a,list), "roll(5) should return a list. Did you forget return?"\nassert len(a)==5, "roll(5) should return 5 numbers, but it returned %d." % len(a)\nassert f(0)==[], "roll(0) should return an empty list."\ntry: b=f(600)\nexcept ValueError: raise AssertionError("roll(600) stopped with a ValueError. A number may appear more than once, so throw each dice by itself with random.randint.")\nassert all(type(x) is int for x in b), "The dice should be whole numbers. Use random.randint."\nassert min(b)>=1 and max(b)<=6, "A dice only has the numbers 1 to 6. Yours gave %s and %s." % (min(b),max(b))\nassert set(b)=={1,2,3,4,5,6}, "In 600 throws every number from 1 to 6 should appear. Yours gave only %s." % sorted(set(b))\nassert f(60)!=f(60), "Two games gave exactly the same numbers. Take out random.seed() and pick a new number each time."\nassert not any("seed(" in x.split("#")[0] for x in src.splitlines()), "Take out seed(). With it, the dice are the same every time the program starts."\nassert out.strip(), "Remember to print roll(5)."' }
};

/* ---------- FILES AND JSON ---------- */
const Zr = n('zr', 'Program memory', 25, 50, 'zone', 44, 88), Zd = n('zd', 'scores.json on disk', 76, 50, 'zone', 44, 88);
const mem = (id, b, c = '', y = 32) => [n('h' + id, id, 25, y - 11, 'lab'), n(id + 'a', 'Ana: 90', 25, y, c === 'hot' ? 'hot' : '', 30), n(id + 'b', 'Ben: ' + b, 25, y + 15, c, 30)];
const disk = (c = '') => [n('fa', '"Ana": 90', 76, 42, c, 34), n('fb', '"Ben": 75', 76, 60, c, 34)];
const files = {
  name: 'Files and JSON', title: 'Files remember after the program ends', stage: 'Core Python',
  intro: 'Variables disappear when a program stops. To keep data until tomorrow, write it to a file. JSON is a simple text format for lists and dictionaries, and the json module saves and loads them for you.',
  code: 'import json\n\nscores = {"Ana": 90, "Ben": 75}\nwith open("scores.json", "w") as file:\n    json.dump(scores, file)\n\nwith open("scores.json") as file:\n    saved = json.load(file)\nsaved["Ben"] = 80\nprint(saved["Ben"])',
  steps: [
    s(3, 'A dictionary in memory. If the program stopped now, it would be gone.', [Zr, ...mem('scores', 75, 'hot')]),
    s(4, 'open() with "w" makes a new file for writing. It is still empty. The word with closes the file when the block ends.', [Zr, Zd, ...mem('scores', 75), n('em', 'empty', 76, 50, 'lab')]),
    s(5, 'json.dump() writes the dictionary into the file as text.', [Zr, Zd, ...mem('scores', 75), ...disk('hot')], '', [['a', 42, 40, 57, 50, 'hotline']]),
    s(7, 'Now imagine it is the next day. The old variables are gone, but the file is still there. We open it for reading.', [Zr, Zd, ...disk()]),
    s(8, 'json.load() reads the text and builds a real dictionary again.', [Zr, Zd, ...disk(), ...mem('saved', 75, 'hot', 47)], '', [['a', 57, 51, 42, 53, 'hotline']]),
    s(9, 'We change Ben to 80. But look at the file: it still says 75.', [Zr, Zd, n('fa', '"Ana": 90', 76, 42, '', 34), n('fb', '"Ben": 75', 76, 60, 'bad', 34), ...mem('saved', 80, 'good', 47)]),
    s(10, 'The program prints 80. To keep that change for tomorrow, you must save the file again with dump.', [Zr, Zd, ...disk(), ...mem('saved', 80, 'good', 47)], '80')
  ],
  notes: [
    ['Plain text, line by line', 'A loop over a file gives one line at a time. When you write, put \\n where a new line must start. Then strip() removes that line break again when you read. Add encoding="utf-8", so that letters such as ñ are always saved correctly.', 'with open("names.txt", "w", encoding="utf-8") as file:\n    file.write("Ana\\nBeño\\n")\n\nwith open("names.txt", encoding="utf-8") as file:\n    for line in file:\n        print(line.strip())'],
    ['Three ways to open', 'Without a letter, or with "r", you read. With "w" you start a new empty file. With "a" you add to the end and keep what is there.', 'with open("log.txt", "a") as file:\n    file.write("Program started\\n")\n\nwith open("log.txt") as file:\n    print(file.read())'],
    ['The first time, there is no file', 'Opening a missing file for reading gives a FileNotFoundError. Catch it, and start with something empty.', 'import json\n\ntry:\n    with open("tasks.json") as file:\n        tasks = json.load(file)\nexcept FileNotFoundError:\n    tasks = []\nprint(tasks)'],
    ['Delete a file', 'os.remove() deletes a file at once, and it does not go to the recycle bin. So check first whether you have the right one.', 'import os\n\nwith open("old.txt", "w") as file:\n    file.write("old")\nif os.path.exists("old.txt"):\n    os.remove("old.txt")\nprint(os.path.exists("old.txt"))']
  ],
  mistake: ['with open("log.txt", "w") as file:\n    file.write("Tuesday\\n")', 'If log.txt already had the line for Monday, that line is now gone. "w" erases the old content at once. Use "a" when you want to add something.'],
  teach: { open: 'Imagine writing a long letter on a whiteboard, and then somebody cleans the board. That is what happens to your variables when a program ends. Today you will learn to write on paper instead.',
    ask: { 3: 'The program has stopped and starts again tomorrow. What is left?', 5: 'We will change the score of Ben in memory. Will the file change too?' },
    close: 'Dump writes your data to a file, and load brings it back. And remember: a change in memory is not saved until you write the file again.' },
  qs: [
    { t: 'mc', q: 'log.txt already has 100 lines. You want to add one more and keep the others. How do you open it?', o: ['open("log.txt")', 'open("log.txt", "w")', 'open("log.txt", "a")', 'open("log.txt", "r")'], a: 2, why: '"a" means append, so new text goes to the end. "w" would erase the 100 lines.' },
    { t: 'out', q: 'What does this print?', code: 'with open("a.txt", "w") as f:\n    f.write("one\\n")\nwith open("a.txt", "w") as f:\n    f.write("two\\n")\nwith open("a.txt") as f:\n    print(f.read().strip())', a: 'two', why: 'The second "w" erased the file before writing, so only two is left.' },
    { t: 'fill', q: 'Fill the blank to read the list back from the file, so this prints 2.', code: 'import json\nwith open("t.json", "w") as f:\n    json.dump(["tea", "rice"], f)\nwith open("t.json") as f:\n    items = json.___(f)\nprint(len(items))', a: ['load'], exp: '2', why: 'dump writes to the file, and load reads from it.' },
    { t: 'mc', q: 'Your program loads scores.json, changes one score and then ends. Tomorrow the old score is back. Why?', o: ['JSON cannot store numbers', 'The changed data was never written back to the file', 'Files are deleted every night', 'load can be used only once'], a: 1, why: 'The change was only in memory. Use json.dump() after every change that you want to keep.' }
  ],
  task: { q: 'Write a function add_score(name, score). It loads the dictionary from scores.json, adds the new score, and saves the file again. The first time there is no file yet, so start with an empty dictionary. Older scores must stay in the file.', start: 'import json\n\ndef add_score(name, score):\n    # 1. load scores.json, or start with {}\n    # 2. add the new score\n    # 3. save the file again\n    pass\n\nadd_score("Ana", 90)\nadd_score("Ben", 75)\n\nwith open("scores.json") as file:\n    print(file.read())', hint: 'Put the loading in try, and catch FileNotFoundError. Then write scores[name] = score, open the file with "w", and use json.dump(scores, file).',
    sol: 'import json\n\ndef add_score(name, score):\n    try:\n        with open("scores.json") as file:\n            scores = json.load(file)\n    except FileNotFoundError:\n        scores = {}\n    scores[name] = score\n    with open("scores.json", "w") as file:\n        json.dump(scores, file)\n\nadd_score("Ana", 90)\nadd_score("Ben", 75)\n\nwith open("scores.json") as file:\n    print(file.read())',
    check: 'import json, os\nf=ns.get("add_score")\nassert callable(f), "Define a function named add_score."\nassert os.path.exists("scores.json"), "scores.json was not made. Save it inside add_score."\ndef now():\n    try:\n        with open("scores.json") as h: return json.load(h)\n    except ValueError: raise AssertionError("scores.json does not hold correct JSON. Write it with json.dump, and use w, not a.")\nassert now()=={"Ana":90,"Ben":75}, "After two calls the file should have Ana 90 and Ben 75, but it has %s." % now()\nf("Carla",60); f("Ben",80)\nassert now()=={"Ana":90,"Ben":80,"Carla":60}, "I also added Carla with 60 and changed Ben to 80. The file should keep Ana too, but it has %s." % now()\nos.remove("scores.json")\ntry: f("Dan",50)\nexcept FileNotFoundError: raise AssertionError("I deleted scores.json to test the very first time, and add_score stopped. Start with {} when there is no file.")\nassert now()=={"Dan":50}, "I deleted the file and added Dan. The new file should have only Dan, but it has %s." % now()' }
};

/* ---------- CLASSES ---------- */
const plan = (c = '') => [n('zc', 'class Student (the plan)', 50, 17, 'zone', 94, 30), n('p1', 'name', 20, 20, c, 18), n('p2', 'scores', 44, 20, c, 20), n('p3', 'add()', 72, 20, c, 20)];
const obj = (id, name, x, sc, c = '', d = '') => [n('z' + id, id, x, 67, 'zone', 44, 56), n(id + 'n', 'name: ' + name, x, 60, c, 34), n(id + 's', 'scores: ' + sc, x, 79, d || c, 38)];
const classes = {
  name: 'Classes', title: 'Classes describe your own objects', stage: 'Core Python',
  intro: 'Some things have both data and actions. A student has a name and scores, and can get a new score. A class is the plan for such a thing. From one plan you can make as many objects as you need.',
  code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n        self.scores = []\n\n    def add(self, score):\n        self.scores.append(score)\n\nana = Student("Ana")\nben = Student("Ben")\nana.add(90)\nprint(ana.scores, ben.scores)',
  steps: [
    s([1, 2, 6], 'The class is only a plan. It says that every student has a name and scores, and can add a score. There is no student yet.', plan('hot')),
    s(9, 'Student("Ana") makes the first object from the plan. Python runs the init function for it.', [...plan(), n('zana', 'ana', 26, 67, 'zone', 44, 56)], '', [['a', 26, 32, 26, 40, 'hotline']]),
    s([3, 4], 'Inside the class, self means this object. So this student gets her own name and her own empty list.', [...plan(), ...obj('ana', 'Ana', 26, '[]', 'hot')]),
    s(10, 'The same plan makes a second object. Ben has his own name and his own list.', [...plan(), ...obj('ana', 'Ana', 26, '[]'), ...obj('ben', 'Ben', 74, '[]', 'hot')], '', [['b', 74, 32, 74, 40, 'hotline']]),
    s([11, 6], 'ana.add(90) uses a function of the class, which is called a method. Python fills in self with ana.', [...plan().map(o => o.id === 'p3' ? { ...o, c: 'hot' } : o), ...obj('ana', 'Ana', 26, '[]'), ...obj('ben', 'Ben', 74, '[]')], '', [['a', 64, 27, 38, 54, 'hotline']]),
    s(7, 'So the 90 goes into the list of Ana. The list of Ben does not change.', [...plan(), ...obj('ana', 'Ana', 26, '[90]', '', 'hot'), ...obj('ben', 'Ben', 74, '[]')]),
    s(12, 'Two objects from one plan, each with its own data.', [...plan(), ...obj('ana', 'Ana', 26, '[90]', '', 'good'), ...obj('ben', 'Ben', 74, '[]', '', 'good')], '[90] []')
  ],
  notes: [
    ['You already use objects', 'A string, a list and a dictionary are objects too. When you write text.upper() or nums.append(5), you call a method of an object.', 'word = "python"\nprint(word.upper())\nprint(type(word))'],
    ['Decide how an object is printed', 'Without the special method __str__, print shows only the class name and a long code. With it, you choose the text.', 'class Book:\n    def __init__(self, title):\n        self.title = title\n\n    def __str__(self):\n        return f"Book: {self.title}"\n\nprint(Book("Noli Me Tangere"))'],
    ['Build on another class', 'A class can take over everything from another class and add something new. This is called inheritance.', 'class Animal:\n    def __init__(self, name):\n        self.name = name\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name} says woof"\n\nprint(Dog("Bantay").speak())']
  ],
  mistake: ['class Dog:\n    def speak():\n        print("Woof")\n\nDog().speak()', 'self is missing in the brackets. Python always sends the object to the method, so it stops with a TypeError. Write def speak(self):'],
  teach: { open: 'Think of a cookie cutter and cookies. The cutter is not a cookie, but it gives every cookie its shape. And when you put sugar on one cookie, the others stay plain. A class is the cutter, and the objects are the cookies.',
    ask: { 1: 'Right now we have only a plan. How many students exist at this moment?', 5: 'We give a score of 90 to Ana. Do you think the list of Ben will change too?' },
    close: 'The class is the plan, and objects are made from it. Self means this one object. Use a class when data and actions belong together. For small programs, plain functions are often enough.' },
  qs: [
    { t: 'out', q: 'What does this print?', code: 'class Cat:\n    def __init__(self, name):\n        self.name = name\n\na = Cat("Mimi")\nb = Cat("Tom")\nprint(b.name)', a: 'Tom', why: 'Each object keeps its own name. b was made with Tom.' },
    { t: 'mc', q: 'What does self mean inside a method?', o: ['The class itself', 'The object that the method was called on', 'The last object that was made', 'The name of the file'], a: 1, why: 'In ana.add(90), self is ana. In ben.add(70), self is ben.' },
    { t: 'fill', q: 'Fill the blank so this prints 5.', code: 'class Box:\n    def __init__(self, size):\n        ___.size = size\n\nprint(Box(5).size)', a: ['self'], exp: '5', why: 'self.size stores the value inside this object, so you can read it later.' },
    { t: 'order', q: 'Build a program that prints 1.', lines: ['class Counter:', '    def __init__(self):', '        self.n = 0', 'c = Counter()', 'c.n += 1', 'print(c.n)'], exp: '1', why: 'First the plan, then an object made from it, then the change, and the result last.' },
    { t: 'mc', q: 'You write ana = Student("Ana"). Which method does Python run by itself?', o: ['add', '__str__', '__init__', 'print'], a: 2, why: '__init__ runs once for every new object and gives it its first values.' }
  ],
  task: { q: 'Write a class Account for a savings box. A new account has a balance of 0. deposit(amount) adds money. withdraw(amount) takes money out and returns True. If there is not enough money, withdraw changes nothing and returns False.', start: 'class Account:\n    def __init__(self):\n        # your code here\n        pass\n\n\nbox = Account()\nbox.deposit(100)\nprint(box.withdraw(30))\nprint(box.withdraw(500))\nprint(box.balance)', hint: 'Store the money in self.balance. In withdraw, first check if amount > self.balance: and return False there.',
    sol: 'class Account:\n    def __init__(self):\n        self.balance = 0\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            return False\n        self.balance -= amount\n        return True\n\n\nbox = Account()\nbox.deposit(100)\nprint(box.withdraw(30))\nprint(box.withdraw(500))\nprint(box.balance)',
    check: 'A=ns.get("Account")\nassert isinstance(A,type), "Define a class named Account."\ntry: a=A(); b=A()\nexcept TypeError: raise AssertionError("Account() should work with nothing in the brackets. Let __init__ have only self, and start the balance at 0.")\nfor m in ("deposit","withdraw"): assert callable(getattr(a,m,None)), "Account needs a method named %s." % m\nassert getattr(a,"balance",None)==0, "A new account should have a balance of 0."\na.deposit(100)\nassert a.balance==100, "After deposit(100) the balance should be 100, but it is %r." % (a.balance,)\na.deposit(50)\nassert a.balance==150, "I put in 100 and then 50. The balance should be 150, but it is %r. Add the new money to the old balance." % (a.balance,)\na.withdraw(50)\nassert a.balance==100, "After withdraw(50) the balance should go from 150 to 100, but it is %r." % (a.balance,)\nassert b.balance==0, "A deposit in one account changed another account. Store the money in self.balance."\nr=a.withdraw(30)\nassert a.balance==70, "After withdraw(30) the balance should be 70, but it is %r." % (a.balance,)\nassert r is True, "withdraw should return True when it works. It returned %r." % (r,)\nr=a.withdraw(500)\nassert a.balance==70, "There was not enough money, so the balance should stay 70, but it is %r." % (a.balance,)\nassert r is False, "withdraw should return False when there is not enough money. It returned %r." % (r,)\nassert a.withdraw(70) is True and a.balance==0, "It should be possible to take out exactly all the money."' }
};

/* ---------- DATABASES ---------- */
const RW = [['Ana', 90], ['Ben', 65], ['Carla', 85]], ry = i => 40 + i * 17;
const Zq = n('zq', 'Your program', 23, 50, 'zone', 41, 90), Zb = n('zb', 'Database', 74, 50, 'zone', 49, 90);
const tab = (k, c = {}) => [n('ht', 'table marks', 74, 17, 'lab'), n('h1', 'name', 63, 27, 'dimhead', 20), n('h2', 'score', 86, 27, 'dimhead', 18), ...RW.slice(0, k).flatMap(([a, b], i) => [n('a' + i, a, 63, ry(i), c[i] || '', 20), n('b' + i, b, 86, ry(i), c[i + 's'] || c[i] || '', 15)])];
const pyrows = (c = '') => RW.map(([a, b], i) => n('p' + i, `${a}, ${b}`, 23, ry(i), c, 30));
const SQ = 'import sqlite3\n';
const database = {
  name: 'Databases', title: 'Databases answer questions about your data', stage: 'Data science',
  intro: 'A JSON file must be read completely, even if you need one line. A database keeps your data in tables, and you ask it a question in a language called SQL. SQLite is a small database that comes with Python. Phones and browsers use it too.',
  code: SQ + 'db = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE marks (name, score)")\nrows = [("Ana", 90), ("Ben", 65), ("Carla", 85)]\ndb.executemany("INSERT INTO marks VALUES (?, ?)", rows)\nfound = db.execute(\n    "SELECT name FROM marks WHERE score > 80")\nprint(found.fetchall())\naverage = db.execute("SELECT AVG(score) FROM marks")\nprint(average.fetchone()[0])',
  steps: [
    s(2, 'connect() opens a database. The special name memory makes one for practice, which disappears when the program ends.', [Zq, Zb]),
    s(3, 'The first SQL command makes an empty table. It is called marks and has two columns.', [Zq, Zb, n('ht', 'table marks', 74, 15, 'hot'), ...tab(0).slice(1)]),
    s(4, 'In your program, there is a list with three tuples. Each tuple will become one row.', [Zq, Zb, ...tab(0), ...pyrows('hot')]),
    s(5, 'INSERT puts the rows into the table. Each question mark is a safe place for one value.', [Zq, Zb, ...tab(3, { 0: 'hot', 1: 'hot', 2: 'hot' }), ...pyrows()], '', [0, 1, 2].map(i => ['l' + i, 39, ry(i), 52, ry(i), 'hotline'])),
    s([6, 7], 'Now ask a question. SELECT names the column you want, and WHERE says which rows. Ben has 65, so his row is left out.', [Zq, Zb, ...tab(3, { 0: 'good', 1: 'bad', 2: 'good' })]),
    s(8, 'fetchall() brings the answer back. It is a list of tuples, with one tuple for each row.', [Zq, Zb, ...tab(3, { 0: 'good', 2: 'good' }), n('r0', "('Ana',)", 23, 42, 'hot', 32), n('r1', "('Carla',)", 23, 62, 'hot', 34)], "[('Ana',), ('Carla',)]", [['l0', 52, ry(0), 40, 42, 'hotline'], ['l2', 52, ry(2), 41, 62, 'hotline']]),
    s(9, 'A database can calculate too. AVG gives the average of a whole column.', [Zq, Zb, ...tab(3, { '0s': 'hot', '1s': 'hot', '2s': 'hot' })], "[('Ana',), ('Carla',)]"),
    s(10, 'There is only one row in this answer, so fetchone() is enough. The average is 80.', [Zq, Zb, ...tab(3), n('av', '80.0', 23, 52, 'good', 22)], "[('Ana',), ('Carla',)]\n80.0")
  ],
  notes: [
    ['Keep it in a file', 'Give a file name instead of :memory:, and call commit() after every change that you want to keep. Without commit, your changes are lost.', SQ + 'db = sqlite3.connect("school.db")\ndb.execute("CREATE TABLE IF NOT EXISTS visits (day)")\ndb.execute("INSERT INTO visits VALUES (?)", ("Monday",))\ndb.commit()\ndb.close()'],
    ['Sort and calculate', 'ORDER BY sorts the answer. Add DESC to start with the largest. COUNT, SUM, MAX and AVG give one number for a whole column.', SQ + 'db = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE stock (item, qty)")\nrows = [("Pen", 5), ("Bag", 2), ("Glue", 9)]\ndb.executemany("INSERT INTO stock VALUES (?, ?)", rows)\nprint(db.execute("SELECT item FROM stock ORDER BY qty DESC").fetchall())\nprint(db.execute("SELECT SUM(qty) FROM stock").fetchone()[0])'],
    ['Change and delete', 'UPDATE changes rows, and DELETE removes them. Always add WHERE. Without it, the command reaches every row in the table.', SQ + 'db = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE stock (item, qty)")\ndb.execute("INSERT INTO stock VALUES (?, ?)", ("Pen", 5))\ndb.execute("UPDATE stock SET qty = ? WHERE item = ?", (9, "Pen"))\nprint(db.execute("SELECT qty FROM stock").fetchone()[0])\ndb.execute("DELETE FROM stock WHERE item = ?", ("Pen",))\nprint(db.execute("SELECT COUNT(*) FROM stock").fetchone()[0])'],
    ['From a database to pandas', 'This one needs the pandas lesson. read_sql() turns the answer into a pandas table, so you can clean it and draw charts from it.', SQ + 'import pandas as pd\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE marks (name, score)")\ndb.execute("INSERT INTO marks VALUES (?, ?)", ("Ana", 90))\nprint(pd.read_sql("SELECT * FROM marks", db))']
  ],
  mistake: ['name = "O\'Neil"\ndb.execute(f"INSERT INTO marks VALUES (\'{name}\', 90)")', 'The quote inside the name breaks the command, so Python stops with an OperationalError. Worse, a visitor of your website could type SQL in this way and steal or delete data. Always use question marks for values.'],
  teach: { open: 'Imagine a library with a million books. You do not walk along all the shelves. You ask the librarian: which books about cats are free today? A database is such a librarian, and SQL is the language you speak with them.',
    ask: { 4: 'We ask for the names with a score above 80. Which students will be in the answer?', 7: 'The scores are 90, 65 and 85. What is their average?' },
    close: 'Create makes a table, insert adds rows, and select asks a question. Put a question mark wherever a value goes, and commit when your data is in a file.' },
  qs: [
    { t: 'mc', q: 'Which SQL question gives the names of all students with a score below 75?', o: ['SELECT name FROM marks WHERE score < 75', 'SELECT score FROM marks WHERE name < 75', 'INSERT name FROM marks WHERE score < 75', 'SELECT marks FROM name WHERE score < 75'], a: 0, why: 'After SELECT comes the column, after FROM the table, and after WHERE the condition.' },
    { t: 'mc', q: 'You save data in school.db. The program gives no error, but the next day the new rows are missing. What did you forget?', o: ['print()', 'db.commit()', 'import pandas', 'SELECT'], a: 1, why: 'Changes are kept only after commit(). A database in a file needs it after you add, change or delete rows.' },
    { t: 'fill', q: 'Fill the blank with an SQL word, so this prints 1.', code: SQ + 'db = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE pets (name, age)")\ndb.executemany("INSERT INTO pets VALUES (?, ?)", [("Mimi", 3), ("Tom", 9)])\nr = db.execute("SELECT name FROM pets ___ age > 5")\nprint(len(r.fetchall()))', a: ['WHERE', 'where'], exp: '1', why: 'WHERE keeps only the rows that fit the condition. Only Tom is older than 5.' },
    { t: 'mc', q: 'Why do you write VALUES (?, ?) and give the values separately?', o: ['It is shorter to type', 'It makes the table smaller', 'It is safe, also when a value has quotes or SQL in it', 'SQL cannot store text otherwise'], a: 2, why: 'The values can never be read as a part of the command, so nobody can sneak in their own SQL.' }
  ],
  task: { q: 'The code makes a table named stock with items and quantities. Ask the database for the items with a quantity below 10, in alphabetical order. Put only the names in a list named low, and print it. Let SQL do the filtering.', start: SQ + '\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE stock (item, qty)")\nrows = [("Pen", 4), ("Bag", 25), ("Glue", 7), ("Book", 10), ("Chalk", 2)]\ndb.executemany("INSERT INTO stock VALUES (?, ?)", rows)\n\n', hint: 'End the question with WHERE qty < 10 ORDER BY item. Each row is a tuple with one value, so use [row[0] for row in answer].',
    sol: SQ + '\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE stock (item, qty)")\nrows = [("Pen", 4), ("Bag", 25), ("Glue", 7), ("Book", 10), ("Chalk", 2)]\ndb.executemany("INSERT INTO stock VALUES (?, ?)", rows)\n\nanswer = db.execute("SELECT item FROM stock WHERE qty < 10 ORDER BY item")\nlow = [row[0] for row in answer]\nprint(low)',
    check: 'L=ns.get("low")\nassert L is not None, "Store the names in a list named low."\nassert not hasattr(L,"fetchall"), "low is still the answer of the database. Make a list from its rows first."\nassert isinstance(L,(list,tuple)), "low should be a list of names, but it is %r." % (L,)\nL=list(L)\nassert not any(isinstance(x,tuple) for x in L), "low still has tuples in it. Take the first value of each row with row[0]."\nassert sorted(map(str,L))==["Chalk","Glue","Pen"], "low should have Chalk, Glue and Pen. Exactly 10 is not below 10. Yours is %s." % L\nassert L==["Chalk","Glue","Pen"], "The names are right, but the order is not. Add ORDER BY item."\nu="\\n".join(x.split("#")[0] for x in src.splitlines()).upper()\nassert "SELECT" in u and "WHERE" in u, "Let the database do the work, with SELECT and WHERE."\nassert "Chalk" in out, "Remember to print low."' }
};

LESSONS.splice(14, 0, database);
LESSONS.splice(9, 0, tuples, mods, files, classes);
LEARN.splice(14, 0, [['Python: sqlite3', PYDOC + 'library/sqlite3.html'], ['SQL as SQLite understands it', 'https://www.sqlite.org/lang.html'], ['W3Schools: Python and SQLite', W3 + 'python_sqlite.asp']]);
LEARN.splice(9, 0,
  [['Python tutorial: tuples and sets', PYDOC + 'tutorial/datastructures.html#tuples-and-sequences'], ['W3Schools: tuples', W3 + 'python_tuples.asp'], ['W3Schools: sets', W3 + 'python_sets.asp']],
  [['Python tutorial: modules', PYDOC + 'tutorial/modules.html'], ['Python: random', PYDOC + 'library/random.html'], ['W3Schools: modules', W3 + 'python_modules.asp']],
  [['Python tutorial: reading and writing files', PYDOC + 'tutorial/inputoutput.html#reading-and-writing-files'], ['Python: json', PYDOC + 'library/json.html'], ['W3Schools: JSON', W3 + 'python_json.asp']],
  [['Python tutorial: classes', PYDOC + 'tutorial/classes.html'], ['W3Schools: classes and objects', W3 + 'python_classes.asp']]);
}
