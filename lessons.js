// Course content. Each lesson: intro, animation (code + steps), notes, mistake, questions, coding challenge.
// n(id, text, x, y, class, width, height): one shape on the animation stage. x/y are % of the stage.
const n = (id, t, x, y, c = '', w, h) => ({ id, t: String(t), x, y, c, w, h });
// s(code line(s), caption, shapes, printed output so far, drawn lines)
const s = (at, say, nodes, out = '', lines = []) => ({ at: [].concat(at), say, nodes, out, lines });

const LESSONS = [];

/* ---------- PRINT ---------- */
{
  const base = [n('zf', 'Your file', 17, 50, 'zone', 28, 84), n('zp', 'Python', 50, 50, 'zone', 28, 84), n('zs', 'Screen', 83, 50, 'zone', 28, 84)];
  const a = (x, y, c) => n('a', x === 83 ? 'Hello' : 'print("Hello")', x, y, c);
  LESSONS.push({
    name: 'Print', title: 'How Python runs your code', stage: 'Basics',
    intro: 'A Python program is a list of instructions in a text file. Python reads the file from top to bottom and does one line at a time. The first instruction to learn is print(), which shows something on the screen.',
    code: 'print("Hello")\nprint(2 + 3)\nprint("Done")',
    steps: [
      s([], 'Three lines are waiting in your file. Nothing has happened yet.', [...base, n('a', 'line 1', 17, 32), n('b', 'line 2', 17, 52), n('c', 'line 3', 17, 72)]),
      s(1, 'Python picks up line 1 and works out what it means.', [...base, n('a', '"Hello"', 50, 50, 'hot'), n('b', 'line 2', 17, 52), n('c', 'line 3', 17, 72)]),
      s(1, 'print() sends the text to the screen. The quotes are not shown: they only mark where the text starts and ends.', [...base, n('a', 'Hello', 83, 32, 'good'), n('b', 'line 2', 17, 52), n('c', 'line 3', 17, 72)], 'Hello'),
      s(2, 'Line 2 has a sum inside the brackets.', [...base, n('a', 'Hello', 83, 32, 'good'), n('b', '2 + 3', 50, 50, 'hot'), n('c', 'line 3', 17, 72)], 'Hello'),
      s(2, 'Python works out the inside of the brackets first. 2 + 3 becomes 5.', [...base, n('a', 'Hello', 83, 32, 'good'), n('b', '5', 50, 50, 'hot'), n('c', 'line 3', 17, 72)], 'Hello'),
      s(2, 'Then it prints the result.', [...base, n('a', 'Hello', 83, 32, 'good'), n('b', '5', 83, 52, 'good'), n('c', 'line 3', 17, 72)], 'Hello\n5'),
      s(3, 'Line 3 runs last. There are no more lines, so the program ends.', [...base, n('a', 'Hello', 83, 32, 'good'), n('b', '5', 83, 52, 'good'), n('c', 'Done', 83, 72, 'good')], 'Hello\n5\nDone')
    ],
    notes: [
      ['Text needs quotes', 'Text in quotes is called a string. Numbers do not need quotes.', 'print("25 students")\nprint(25)'],
      ['Print several things at once', 'Separate them with commas. Python puts a space between them.', 'print("Total:", 4 * 5)'],
      ['Comments are for people', 'Python ignores everything after a # sign, unless the sign is inside quotes. Use comments to explain your code.', '# This line does nothing\nprint("This line runs")']
    ],
    mistake: ['print(Hello)', 'Without quotes, Python thinks Hello is the name of something you created earlier, and stops with a NameError.'],
    qs: [
      { t: 'mc', q: 'What does this print?', code: 'print("2 + 3")', o: ['2 + 3', '5', '"2 + 3"', 'An error'], a: 0, run: 1, why: 'The sum is inside quotes, so it is text. Python prints text exactly as written, without the quotes.' },
      { t: 'out', q: 'Type exactly what appears on the screen.', code: 'print("A")\n# print("B")\nprint("C")', a: 'A\nC', why: 'The middle line starts with #, so it is a comment and Python skips it.' },
      { t: 'fill', q: 'Fill the blank so the screen shows: Score: 10', code: 'print("Score:"___ 10)', a: [','], exp: 'Score: 10', why: 'A comma separates two things to print, and Python adds the space for you.' }
    ],
    task: { q: 'Print your first name on one line. On the next line, print the result of 12 * 12 and let Python do the multiplication.', start: '# Write two print lines below\n', hint: 'The name goes in quotes. The sum does not.', sol: 'print("Ana")\nprint(12 * 12)', check: 'L=out.strip().splitlines()\nassert len(L)==2, "Your program should print exactly two lines. It printed %d." % len(L)\nassert L[1].strip()=="144", "The second line should be 144."\nassert "144" not in src, "Let Python work out 12 * 12 instead of typing the answer."' }
  });
}

/* ---------- VARIABLES ---------- */
{
  const z = [n('zn', 'Names', 25, 50, 'zone', 40, 84), n('zv', 'Values in memory', 73, 50, 'zone', 46, 84)];
  LESSONS.push({
    name: 'Variables', title: 'Variables give values a name', stage: 'Basics',
    intro: 'A variable is a name attached to a value, like a label tied to an object. When you use the name later, Python follows it to the value. You attach a name with a single equals sign.',
    code: 'age = 20\nname = "Ana"\nage = age + 1\nprint(name, age)',
    steps: [
      s([], 'Memory is empty at the start.', z),
      s(1, 'Python creates the value 20.', [...z, n('v20', '20', 73, 35, 'hot')]),
      s(1, 'Then it ties the name age to that value.', [...z, n('age', 'age', 25, 35, 'good'), n('v20', '20', 73, 35)], '', [['l1', 32, 35, 67, 35]]),
      s(2, 'The same happens for name. This value is text, so it has quotes.', [...z, n('age', 'age', 25, 35), n('v20', '20', 73, 35), n('name', 'name', 25, 78, 'good'), n('ana', '"Ana"', 73, 78, 'hot')], '', [['l1', 32, 35, 67, 35], ['l2', 33, 78, 64, 78]]),
      s(3, 'Python does the right side of = first. It follows age to 20 and adds 1.', [...z, n('age', 'age', 25, 35), n('v20', '20', 73, 35, 'hot'), n('v21', '20 + 1', 73, 57, 'hot'), n('name', 'name', 25, 78), n('ana', '"Ana"', 73, 78)], '', [['l1', 32, 35, 67, 35], ['l2', 33, 78, 64, 78]]),
      s(3, 'The result is a new value, 21. Now the name age moves to it. The old 20 is no longer used.', [...z, n('age', 'age', 25, 57, 'good'), n('v20', '20', 73, 35, 'dim'), n('v21', '21', 73, 57, 'hot'), n('name', 'name', 25, 78), n('ana', '"Ana"', 73, 78)], '', [['l1', 32, 57, 67, 57], ['l2', 33, 78, 64, 78]]),
      s(4, 'print() follows both names and shows their current values.', [...z, n('age', 'age', 25, 57, 'good'), n('v21', '21', 73, 57, 'good'), n('name', 'name', 25, 78, 'good'), n('ana', '"Ana"', 73, 78, 'good')], 'Ana 21', [['l1', 32, 57, 67, 57], ['l2', 33, 78, 64, 78]])
    ],
    notes: [
      ['Every value has a type', 'The four you will use most: int (whole number), float (decimal), str (text) and bool (True or False).', 'print(type(20))\nprint(type(1.75))\nprint(type("Ana"))\nprint(type(True))'],
      ['You can convert between types', 'int() turns text into a whole number, str() turns a number into text.', 'print(int("20") + 5)'],
      ['input() always gives text', 'When you ask the user for a number, convert it before doing maths. Try this one on your own computer.', 'age = int(input("Your age: "))']
    ],
    mistake: ['age = "20"\nprint(age + 1)', 'The quotes make "20" text. Python will not add text and a number, so it stops with a TypeError. Use int(age) + 1.'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'x = 5\ny = x\nx = 9\nprint(y)', a: '5', why: 'y = x ties y to the value 5. Moving x to 9 later does not move y.' },
      { t: 'mc', q: 'What does this print?', code: 'a = "4"\nb = "2"\nprint(a + b)', o: ['6', '42', '4 2', 'An error'], a: 1, run: 1, why: 'Both values are text. Adding two strings joins them together.' },
      { t: 'mc', q: 'Which value is a float?', o: ['7', '"7.5"', '7.5', 'True'], a: 2, why: '7.5 has a decimal point and no quotes. "7.5" looks similar, but the quotes make it a string.' },
      { t: 'order', q: 'Put the lines in order so the program prints 15.', lines: ['price = 10', 'price = price + 5', 'print(price)'], exp: '15', why: 'A name must exist before you can use it, and the change must happen before printing.' }
    ],
    task: { q: 'A shirt costs 250 and you buy 3. Store these in variables named price and quantity, calculate a variable named total, and print total.', start: 'price = 250\n# add quantity, total and print\n', hint: 'total = price * quantity', sol: 'price = 250\nquantity = 3\ntotal = price * quantity\nprint(total)', check: 'assert "quantity" in ns, "Create a variable named quantity."\nassert "total" in ns, "Create a variable named total."\nassert ns["total"]==750, "total should be 750, but it is %r." % (ns["total"],)\nassert "750" in out, "Remember to print total."' }
  });
}

/* ---------- STRINGS ---------- */
{
  const W = [...'python'], X = i => 15 + i * 14;
  const row = (hot = []) => [n('w', 'word', 15, 14, 'lab'), ...W.map((c, i) => n('c' + i, c, X(i), 34, hot.includes(i) ? 'hot' : '', 11)), ...W.map((c, i) => n('i' + i, i, X(i), 51, 'lab'))];
  const neg = W.map((c, i) => n('m' + i, i - 6, X(i), 62, 'lab'));
  LESSONS.push({
    name: 'Strings', title: 'Strings are rows of characters', stage: 'Basics',
    intro: 'A string holds text. Python keeps the characters in a row and gives each one a position number, called an index. Counting starts at 0, not 1.',
    code: 'word = "python"\nprint(word[0])\nprint(word[-1])\nprint(word[0:3])\nprint(word.upper())',
    steps: [
      s(1, 'Each character sits in its own cell. The numbers below are the indexes, starting at 0.', row()),
      s(2, 'word[0] asks for the character at index 0. That is the first one.', [...row([0]), n('r', 'p', 50, 84, 'good')], 'p'),
      s(3, 'Negative indexes count from the end, so -1 is always the last character.', [...row([5]), ...neg, n('r', 'n', 50, 84, 'good')], 'p\nn'),
      s(4, 'word[0:3] is a slice. It starts at index 0 and stops before index 3.', [...row([0, 1, 2]), n('stop', 'stop', X(3), 66, 'bad'), n('r', 'pyt', 50, 86, 'good')], 'p\nn\npyt'),
      s(5, 'word.upper() builds a new string in capitals. The original does not change.', [...row(), n('r', 'PYTHON', 50, 84, 'good')], 'p\nn\npyt\nPYTHON')
    ],
    notes: [
      ['Put values inside text with an f-string', 'Write f before the quotes and put names inside curly brackets.', 'name = "Ana"\nscore = 91.456\nprint(f"{name} got {score:.1f}")'],
      ['Useful string tools', 'strip() removes spaces and line breaks at both ends, replace() swaps text, split() cuts text into a list.', 'raw = "  red,blue  "\nprint(raw.strip())\nprint(raw.strip().split(","))'],
      ['len() counts characters', 'Spaces count too. The last index is always one less than the length.', 'print(len("hi you"))'],
      ['Join text with a plus sign', 'The plus sign puts two texts together, without a space between them. A number must become text first, with str().', 'first = "Ana"\nlast = "Cruz"\nprint(first + " " + last)\nprint("Age: " + str(20))']
    ],
    mistake: ['word = "python"\nprint(word[6])', 'There are 6 characters, but the indexes run from 0 to 5. Index 6 does not exist, so Python raises an IndexError.'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'city = "Manila"\nprint(city[1])', a: 'a', why: 'Index 0 is M, so index 1 is the second character, a.' },
      { t: 'mc', q: 'What does this print?', code: 'code = "DATA2026"\nprint(code[0:4])', o: ['DATA2', 'DATA', 'ATA2', 'DAT'], a: 1, run: 1, why: 'The slice takes indexes 0, 1, 2 and 3. It stops before 4.' },
      { t: 'fill', q: 'Fill the blank so this prints: Hi Ben', code: 'name = "Ben"\nprint(___"Hi {name}")', a: ['f', 'F'], exp: 'Hi Ben', why: 'The f before the quotes tells Python to replace {name} with its value.' },
      { t: 'mc', q: 'What does this print?', code: 'pet = "cat"\npet.upper()\nprint(pet)', o: ['CAT', 'Cat', 'An error', 'cat'], a: 3, run: 1, why: 'upper() creates a new string, but nothing kept it. To keep it, write pet = pet.upper().' }
    ],
    task: { q: 'The email variable holds an address. Use split("@") to get the part before the @ sign, store it in user, and print it in capital letters.', start: 'email = "ana.cruz@example.com"\n', hint: 'email.split("@") gives a list with two parts. The first is at index 0.', sol: 'email = "ana.cruz@example.com"\nuser = email.split("@")[0]\nprint(user.upper())', check: 'assert "user" in ns, "Store the first part in a variable named user."\nassert str(ns["user"]).lower()=="ana.cruz", "user should be ana.cruz, but it is %r." % (ns["user"],)\nassert "ANA.CRUZ" in out, "Print the user in capital letters."' }
  });
}

/* ---------- DECISIONS ---------- */
{
  const g = (a = '', b = '', c = '') => [n('g1', 'score >= 90 ?', 36, 34, a, 40), n('g2', 'score >= 75 ?', 36, 58, b, 40), n('g3', 'else', 36, 82, c, 40), n('r1', '"A"', 80, 34, 'dim', 24), n('r3', '"Retake"', 80, 82, 'dim', 24)];
  const r2 = c => n('r2', '"Pass"', 80, 58, c, 24);
  LESSONS.push({
    name: 'Decisions', title: 'Decisions with if, elif and else', stage: 'Basics',
    intro: 'Programs choose what to do by asking questions with a True or False answer. Python checks each question in order and runs only the first block whose answer is True.',
    code: 'score = 82\nif score >= 90:\n    grade = "A"\nelif score >= 75:\n    grade = "Pass"\nelse:\n    grade = "Retake"\nprint(grade)',
    steps: [
      s(1, 'The score is 82. It will travel down through the questions.', [...g(), r2('dim'), n('b', '82', 36, 12, 'hot')]),
      s(2, 'First question: is 82 at least 90? False, so Python skips line 3.', [...g('bad'), r2('dim'), n('b', '82', 8, 34, 'hot')]),
      s(4, 'Next question: is 82 at least 75? True.', [...g('dim', 'good'), r2('dim'), n('b', '82', 8, 58, 'hot')]),
      s(5, 'Python runs the block under this question, so grade becomes "Pass".', [...g('dim', 'good'), r2('good'), n('b', '82', 8, 58)], '', [['l', 57, 58, 67, 58]]),
      s(8, 'Once one block has run, the rest are skipped. Python never reaches else and moves on to line 8.', [...g('dim', '', 'dim'), r2('good')], 'Pass')
    ],
    notes: [
      ['Six comparisons', 'Use == equal, != not equal, <, >, <= and >=. A single = stores a value; a double == asks a question.', 'print(5 == 5)\nprint(5 != 5)'],
      ['Indentation is part of the code', 'The four spaces show which lines belong to the if. Python uses them instead of brackets.', 'rain = False\nif rain:\n    print("Take an umbrella")\nprint("Go outside")'],
      ['Combine questions', 'and needs both to be True. or needs at least one. not flips the answer.', 'age = 20\nhas_id = True\nprint(age >= 18 and has_id)'],
      ['match compares one value with many', 'When every question is about the same value, match is easier to read than a long row of elif. The bar sign means or, and the underscore fits everything else.', 'day = "Sun"\nmatch day:\n    case "Sat" | "Sun":\n        print("Weekend")\n    case "Mon":\n        print("Back to work")\n    case _:\n        print("Normal day")']
    ],
    mistake: ['if score = 90:\n    print("Exactly 90")', 'One equals sign stores a value. To compare, use two: if score == 90. Python stops with a SyntaxError.'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'temp = 30\nif temp > 35:\n    print("Hot")\nelif temp > 25:\n    print("Warm")\nelif temp > 15:\n    print("Mild")', a: 'Warm', why: '30 is also greater than 15, but Python stops at the first True question.' },
      { t: 'out', q: 'Watch the indentation. What does this print?', code: 'n = 3\nif n > 10:\n    print("Big")\nprint("Finished")', a: 'Finished', why: 'The last line is not indented, so it is outside the if and always runs.' },
      { t: 'mc', q: 'Which line checks that age is between 13 and 19, including both ends?', o: ['if age > 13 and age < 19:', 'if age >= 13 or age <= 19:', 'if age >= 13 and age <= 19:', 'if age = 13 to 19:'], a: 2, why: 'Both conditions must hold, so use and. The version with or is True for every age.' },
      { t: 'order', q: 'Build a program that prints Even.', lines: ['n = 8', 'if n % 2 == 0:', '    print("Even")', 'else:', '    print("Odd")'], exp: 'Even', why: '% gives the remainder of a division. A remainder of 0 after dividing by 2 means the number is even.' },
      { t: 'out', q: 'What does this print?', code: 'color = "blue"\nmatch color:\n    case "red":\n        print("Stop")\n    case "green":\n        print("Go")\n    case _:\n        print("Unknown")', a: 'Unknown', why: 'No case has blue, so Python uses the underscore, which fits everything.' }
    ],
    task: { q: 'Entry is free for children under 5, costs 50 for ages 5 to 17, and 100 for everyone else. Set a variable named price based on age.', start: 'age = 12\n# decide the price here\n\nprint(price)', hint: 'Start with if age < 5: and set price = 0 inside it.', sol: 'age = 12\nif age < 5:\n    price = 0\nelif age <= 17:\n    price = 50\nelse:\n    price = 100\nprint(price)', check: 'import re, io, contextlib\nassert ns.get("price")==50, "For age 12 the price should be 50."\nfor a,p in [(4,0),(5,50),(17,50),(18,100)]:\n    d={}\n    with contextlib.redirect_stdout(io.StringIO()):\n        exec(re.sub(r"(?m)^age\\s*=.*$", "age = %d" % a, src, count=1), d)\n    assert d.get("price")==p, "I also tried age %d. The price should be %d, but it was %r." % (a,p,d.get("price"))' }
  });
}

/* ---------- LOOPS ---------- */
{
  const V = [4, 7, 2], steps = [], z = [n('t', 'total', 78, 34, 'lab'), n('nl', 'n', 40, 66, 'lab')];
  const tiles = (cur, where) => V.map((v, i) => n('v' + i, v, i === cur && where ? where[0] : 12 + i * 14, i === cur && where ? where[1] : 30, i === cur ? 'hot' : i < cur ? 'dim' : '', 11));
  let tot = 0;
  steps.push(s(1, 'total starts at 0. The three numbers wait in a list.', [...tiles(-1), z[0], n('T', 0, 78, 52, 'good', 18)]));
  V.forEach((v, i) => {
    steps.push(s(2, `Round ${i + 1}: the loop takes the next item and names it n. Now n is ${v}.`, [...tiles(i, [40, 82]), ...z, n('T', tot, 78, 52, '', 18)]));
    steps.push(s(3, `The indented line runs: ${tot} + ${v} is ${tot + v}. total is updated.`, [...tiles(i, [62, 52]), ...z, n('T', tot + v, 78, 52, 'good', 18)]));
    tot += v;
  });
  steps.push(s(4, 'No items are left, so the loop ends. Python continues with the line that is not indented.', [...tiles(3), z[0], n('T', tot, 78, 52, 'good', 18)], '13'));
  LESSONS.push({
    name: 'Loops', title: 'Loops repeat work for you', stage: 'Basics',
    intro: 'A for loop takes the items of a collection one at a time and runs the same lines for each. This is how a program handles three numbers or three million with the same code.',
    code: 'total = 0\nfor n in [4, 7, 2]:\n    total = total + n\nprint(total)', steps,
    notes: [
      ['range() makes numbers for you', 'range(5) gives 0, 1, 2, 3, 4. It stops before the number you give. range(1, 6) gives 1 to 5.', 'for i in range(1, 4):\n    print(i, i * i)'],
      ['while repeats until something changes', 'Use it when you do not know how many rounds you need.', 'money = 100\nweeks = 0\nwhile money > 0:\n    money = money - 30\n    weeks += 1\nprint(weeks)'],
      ['Shorter updates', 'total += n means the same as total = total + n.', 'count = 0\ncount += 5\nprint(count)']
    ],
    mistake: ['n = 1\nwhile n < 5:\n    print(n)', 'n never changes, so the question stays True forever. Add n += 1 inside the loop. If a program is stuck in a terminal, press Ctrl + C to stop it.'],
    qs: [
      { t: 'out', q: 'Type everything this prints, one line each.', code: 'for i in range(3):\n    print(i)', a: '0\n1\n2', why: 'range(3) starts at 0 and stops before 3.' },
      { t: 'out', q: 'What does this print?', code: 'count = 0\nfor x in [5, 12, 8, 20]:\n    if x > 10:\n        count += 1\nprint(count)', a: '2', why: 'Only 12 and 20 are greater than 10, so count goes up twice.' },
      { t: 'mc', q: 'How many times does this print Hi?', code: 'for i in range(2, 6):\n    print("Hi")', o: ['6', '5', '4', '3'], a: 2, why: 'The numbers are 2, 3, 4 and 5. That is four rounds.' },
      { t: 'order', q: 'Build a program that prints the sum of 1 to 5.', lines: ['total = 0', 'for i in range(1, 6):', '    total += i', 'print(total)'], exp: '15', why: 'Start the total before the loop, update it inside, and print it after.' }
    ],
    task: { q: 'Use a loop to print the 7 times table from 7 x 1 to 7 x 10. Print only the answers, one on each line.', start: '# 7, 14, 21, ... 70\n', hint: 'for i in range(1, 11): gives you 1 to 10.', sol: 'for i in range(1, 11):\n    print(7 * i)', check: 'assert out.split()==[str(7*i) for i in range(1,11)], "The output should be the ten numbers 7, 14, 21 and so on up to 70."\nassert "for" in src or "while" in src, "The numbers are right. Now do it with a loop."' }
  });
}

/* ---------- LISTS ---------- */
{
  const row = (a, hot = [], gone) => [n('nm', 'nums', 12, 16, 'lab'), ...a.map((v, i) => n('v' + v, v, 14 + i * 18, 44, hot.includes(v) ? 'hot' : '', 13)), ...a.map((v, i) => n('i' + i, i, 14 + i * 18, 64, 'lab')), ...(gone ? [n('v' + gone[0], gone[0], gone[1], 86, 'bad', 13)] : [])];
  LESSONS.push({
    name: 'Lists', title: 'Lists keep items in order', stage: 'Core Python',
    intro: 'A list holds many values under one name. It keeps them in order, numbers them from 0, and lets you add, remove and change items at any time.',
    code: 'nums = [5, 8, 3]\nnums.append(9)\nnums.insert(1, 6)\nnums.remove(8)\nnums.sort()\nprint(nums)',
    steps: [
      s(1, 'Three items in one list, at indexes 0, 1 and 2.', row([5, 8, 3])),
      s(2, 'append(9) adds a new item at the end.', row([5, 8, 3, 9], [9])),
      s(3, 'insert(1, 6) puts 6 at index 1. Every item after it moves one place to the right.', row([5, 6, 8, 3, 9], [6])),
      s(4, 'remove(8) finds the first 8 and takes it out. The items after it close the gap.', row([5, 6, 3, 9], [], [8, 50])),
      s(5, 'sort() rearranges the same list from smallest to largest.', row([3, 5, 6, 9], [3, 5, 6, 9])),
      s(6, 'Printing the list shows its current contents.', row([3, 5, 6, 9]), '[3, 5, 6, 9]')
    ],
    notes: [
      ['Read items like characters in a string', 'Indexes, negative indexes and slices all work the same way.', 'days = ["Mon", "Tue", "Wed"]\nprint(days[0], days[-1])\nprint(days[0:2])'],
      ['Quick facts about a list', 'len, sum, min, max and in work directly on lists.', 'marks = [80, 95, 70]\nprint(len(marks), sum(marks), max(marks))\nprint(95 in marks)'],
      ['Build a list in one line', 'A list comprehension is a short loop that makes a new list. You will see it often in data work.', 'marks = [80, 95, 70]\nhigh = [m for m in marks if m >= 80]\nprint(high)']
    ],
    mistake: ['nums = [3, 1, 2]\nnums = nums.sort()\nprint(nums)', 'sort() changes the list itself and returns None, so this prints None. Write nums.sort() on its own, or nums = sorted(nums).'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'a = [10, 20, 30]\na.append(40)\nprint(a[-1])', a: '40', why: 'append adds 40 at the end, and -1 is the last item.' },
      { t: 'mc', q: 'What does this print?', code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)', o: ['[1, 2, 3]', '[1, 2, 3, 4]', '[4]', 'An error'], a: 1, run: 1, why: 'b = a gives the same list a second name. A change through one name is visible through both. Use a.copy() for a separate list.' },
      { t: 'out', q: 'What does this print?', code: 'print([x * 2 for x in [1, 2, 3]])', a: '[2, 4, 6]', why: 'The comprehension takes each item, doubles it, and collects the results.' },
      { t: 'fill', q: 'Fill the blank so this prints 3.', code: 'pets = ["cat", "dog", "fish"]\nprint(___(pets))', a: ['len'], exp: '3', why: 'len() counts the items in a list.' }
    ],
    task: { q: 'From the temps list, make a new list named hot with only the values above 30. Then print the average of hot.', start: 'temps = [28, 31, 35, 29, 33]\n', hint: 'The average is sum(hot) / len(hot).', sol: 'temps = [28, 31, 35, 29, 33]\nhot = [t for t in temps if t > 30]\nprint(sum(hot) / len(hot))', check: 'assert "hot" in ns, "Create a list named hot."\nassert list(ns["hot"])==[31,35,33], "hot should be [31, 35, 33], but it is %r." % (ns["hot"],)\nassert "33.0" in out, "Print the average. It should be 33.0."' }
  });
}

/* ---------- DICTIONARIES ---------- */
{
  const D = (o, hot = {}) => [n('k', 'key', 32, 12, 'lab'), n('v', 'value', 68, 12, 'lab'), ...Object.entries(o).flatMap(([k, v], i) => [n('k' + k, `"${k}"`, 32, 30 + i * 22, hot[k] ? hot[k][0] : '', 26), n('v' + k, v, 68, 30 + i * 22, hot[k] ? hot[k][1] : '', 16)])];
  const L = (o) => Object.keys(o).map((k, i) => ['l' + k, 46, 30 + i * 22, 59, 30 + i * 22]);
  const a = { pen: 12, book: 5 }, b = { pen: 12, book: 5, bag: 3 }, c = { pen: 10, book: 5, bag: 3 };
  LESSONS.push({
    name: 'Dictionaries', title: 'Dictionaries look things up by key', stage: 'Core Python',
    intro: 'A list finds items by position. A dictionary finds them by a key that you choose, such as a name or a product code. It works like a phone book: look up the name and get the number.',
    code: 'stock = {"pen": 12, "book": 5}\nprint(stock["book"])\nstock["bag"] = 3\nstock["pen"] = 10\nfor item, count in stock.items():\n    print(item, count)',
    steps: [
      s(1, 'Two pairs. Each key on the left leads to one value on the right.', D(a), '', L(a)),
      s(2, 'Give Python the key "book" and it goes straight to the value.', D(a, { book: ['hot', 'good'] }), '5', L(a)),
      s(3, '"bag" is not in the dictionary yet, so this adds a new pair.', D(b, { bag: ['hot', 'hot'] }), '5', L(b)),
      s(4, '"pen" already exists, so its value is replaced. A key can appear only once.', D(c, { pen: ['hot', 'good'] }), '5', L(c)),
      s([5, 6], 'items() hands the loop one pair at a time. First: pen and 10.', D(c, { pen: ['hot', 'hot'] }), '5\npen 10', L(c)),
      s([5, 6], 'Second: book and 5.', D(c, { book: ['hot', 'hot'] }), '5\npen 10\nbook 5', L(c)),
      s([5, 6], 'Third: bag and 3. The loop is finished.', D(c, { bag: ['hot', 'hot'] }), '5\npen 10\nbook 5\nbag 3', L(c))
    ],
    notes: [
      ['Avoid a crash on a missing key', 'get() returns a fallback value when the key does not exist. If you do not give one, you get None.', 'stock = {"pen": 12}\nprint(stock.get("ruler", 0))'],
      ['Count things', 'This pattern is the start of almost all data summaries.', 'votes = ["red", "blue", "red"]\ncount = {}\nfor v in votes:\n    count[v] = count.get(v, 0) + 1\nprint(count)'],
      ['A table is a list of dictionaries', 'Each dictionary is one row. pandas, later in this course, grows out of this idea.', 'rows = [{"name": "Ana", "age": 20}, {"name": "Ben", "age": 22}]\nprint(rows[1]["name"])']
    ],
    mistake: ['stock = {"pen": 12}\nprint(stock["Pen"])', 'Keys must match exactly, including capital letters. "Pen" does not exist, so Python raises a KeyError.'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'ages = {"Ana": 20, "Ben": 22}\nages["Ana"] = 21\nprint(ages["Ana"])', a: '21', why: 'The key already exists, so the assignment replaces its value.' },
      { t: 'out', q: 'What does this print?', code: 'd = {"a": 1, "b": 2}\nd["c"] = 3\nprint(len(d))', a: '3', why: 'len() counts the key and value pairs. There were two and one was added.' },
      { t: 'mc', q: 'You need to find a student by ID number as quickly and simply as possible. What fits best?', o: ['A list of names', 'A dictionary with the ID as key', 'One long string', 'A separate variable for each student'], a: 1, why: 'A dictionary goes straight from the key to the value, with no searching.' },
      { t: 'fill', q: 'Fill the blank so this prints 0 instead of crashing.', code: 'd = {"x": 5}\nprint(d.___("y", 0))', a: ['get'], exp: '0', why: 'get() looks for the key and returns the second argument if it is missing.' }
    ],
    task: { q: 'Count how many times each letter appears in the word "banana". Store the counts in a dictionary named count and print it.', start: 'word = "banana"\ncount = {}\n', hint: 'Loop over the word. Inside, use count.get(letter, 0) + 1.', sol: 'word = "banana"\ncount = {}\nfor letter in word:\n    count[letter] = count.get(letter, 0) + 1\nprint(count)', check: 'assert dict(ns.get("count",{}))=={"b":1,"a":3,"n":2}, "count should have b: 1, a: 3 and n: 2. Yours is %r." % (ns.get("count"),)\nassert out.strip(), "Remember to print count."' }
  });
}

/* ---------- FUNCTIONS ---------- */
{
  const M = n('zm', 'Main program', 24, 50, 'zone', 42, 84), F = n('zf', 'area()', 74, 50, 'zone', 46, 84), wh = (c = '') => [n('w', 'w = 3', 64, 34, c, 19), n('h', 'h = 4', 85, 34, c, 19)];
  LESSONS.push({
    name: 'Functions', title: 'Functions are reusable tools', stage: 'Core Python',
    intro: 'A function is a named block of code. You define it once, then call it whenever you need it. Values go in as arguments, and one result comes back with return.',
    code: 'def area(w, h):\n    result = w * h\n    return result\n\na = area(3, 4)\nprint(a)',
    steps: [
      s(1, 'def saves the function for later. The code inside does not run yet.', [M, n('fn', 'area', 24, 34, 'good')]),
      s(5, 'Line 5 calls area with 3 and 4.', [M, n('fn', 'area', 24, 34), n('w', '3', 17, 60, 'hot'), n('h', '4', 32, 60, 'hot')]),
      s(1, 'Python opens a private workspace for this call. 3 becomes w and 4 becomes h.', [M, F, n('fn', 'area', 24, 34), ...wh('hot')]),
      s(2, 'Inside the workspace, w * h gives 12.', [M, F, n('fn', 'area', 24, 34), ...wh(), n('r', 'result = 12', 74, 62, 'hot')]),
      s(3, 'return sends 12 back to the place that called the function. The workspace and its names disappear.', [M, n('fn', 'area', 24, 34), n('r', '12', 24, 66, 'hot')]),
      s(5, 'The returned value is stored in a.', [M, n('fn', 'area', 24, 34), n('r', 'a = 12', 24, 66, 'good')]),
      s(6, 'You can call area again with other numbers without rewriting it.', [M, n('fn', 'area', 24, 34), n('r', 'a = 12', 24, 66, 'good')], '12')
    ],
    notes: [
      ['return is not print', 'print shows a value to a person. return gives a value back to the program so it can use it.', 'def double(x):\n    return x * 2\n\nprint(double(5) + 1)'],
      ['Default values', 'A name in the brackets of def is called a parameter. It can have a default value, which is used when the call gives no argument for it.', 'def greet(name, word="Hello"):\n    return f"{word}, {name}"\n\nprint(greet("Ana"))\nprint(greet("Ben", "Hi"))'],
      ['Borrow functions with import', 'Python ships with many ready-made functions in modules.', 'import math\nprint(math.sqrt(49))'],
      ['Any number of arguments', 'A star in front of a parameter collects all the values of the call. Two stars collect values that have a name, in a dictionary. Most people call them args and kwargs.', 'def total(*args):\n    return sum(args)\n\ndef show(**kwargs):\n    print(kwargs)\n\nprint(total(1, 2, 3, 4))\nshow(name="Ana", age=20)'],
      ['A tiny function with lambda', 'lambda makes a small function in one line, without a name. It is handy for telling sorted() what to sort by.', 'words = ["banana", "fig", "kiwi"]\nprint(sorted(words, key=lambda word: len(word)))']
    ],
    mistake: ['def add(a, b):\n    a + b\n\nprint(add(2, 3))', 'The sum is calculated and thrown away because return is missing. The function gives back None. Write return a + b.'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'def f(x):\n    return x + 10\n\nprint(f(5))', a: '15', why: 'x is 5 inside the function, and 5 + 10 comes back.' },
      { t: 'mc', q: 'What does this print?', code: 'def show(x):\n    x = x * 2\n\nx = 4\nshow(x)\nprint(x)', o: ['8', 'None', '4', 'An error'], a: 2, run: 1, why: 'The x inside the function is a separate name in its own workspace. The x outside stays 4.' },
      { t: 'order', q: 'Build a program that prints 9.', lines: ['def square(n):', '    return n * n', 'answer = square(3)', 'print(answer)'], exp: '9', why: 'Define first, call second, use the result last.' },
      { t: 'fill', q: 'Fill the blank so this prints 7.', code: 'def add(a, b):\n    ___ a + b\n\nprint(add(3, 4))', a: ['return'], exp: '7', why: 'return hands the sum back to print().' },
      { t: 'out', q: 'What does this print?', code: 'def count(*args):\n    return len(args)\n\nprint(count(7, 7, 2))', a: '3', why: 'The star collects the three values together, and len() counts them.' },
      { t: 'mc', q: 'What does this print?', code: 'pairs = [["Ana", 90], ["Ben", 70]]\npairs.sort(key=lambda p: p[1])\nprint(pairs[0][0])', o: ['Ana', 'Ben', '70', 'An error'], a: 1, run: 1, why: 'The lambda says: sort by the number at index 1. 70 is the smallest, so Ben comes first.' }
    ],
    task: { q: 'Write a function named average that takes a list of numbers and returns their average. For an empty list it should return 0.', start: 'def average(numbers):\n    # your code here\n    pass\n\nprint(average([80, 90, 100]))', hint: 'Check if len(numbers) == 0 first. Otherwise return sum(numbers) / len(numbers).', sol: 'def average(numbers):\n    if len(numbers) == 0:\n        return 0\n    return sum(numbers) / len(numbers)\n\nprint(average([80, 90, 100]))', check: 'f=ns.get("average")\nassert callable(f), "Define a function named average."\nassert f([80,90,100])==90, "average([80, 90, 100]) should return 90, but it returned %r." % (f([80,90,100]),)\nassert f([1,2])==1.5, "average([1, 2]) should return 1.5."\ntry:\n    e=f([])\nexcept ZeroDivisionError:\n    raise AssertionError("An empty list causes a division by zero. Handle that case first.")\nassert e==0, "average([]) should return 0."' }
  });
}

/* ---------- ERRORS ---------- */
{
  const V = ['"12"', '"abc"', '"5"'], q = (cur) => V.map((v, i) => i < cur ? null : n('v' + i, v, 13, 26 + (i - cur) * 24, '')).filter(Boolean);
  const z = (t, c = '') => [n('g', 'int( )', 45, 26, 'zone', 26, 32), n('tl', 'total', 82, 14, 'lab'), n('T', t, 82, 32, c, 16)];
  LESSONS.push({
    name: 'Errors', title: 'Handle errors without crashing', stage: 'Core Python',
    intro: 'Real data is messy, and errors are normal. An error message tells you the line and the reason. With try and except, you decide what happens next so that one bad value does not stop the whole program.',
    code: 'values = ["12", "abc", "5"]\ntotal = 0\nfor v in values:\n    try:\n        total += int(v)\n    except ValueError:\n        print("Skipped", v)\nprint(total)',
    steps: [
      s([1, 2], 'Three pieces of text wait to be turned into numbers. One of them is not a number.', [...q(0), ...z(0)]),
      s([4, 5], 'Python tries int("12"). It works.', [...q(1), ...z(0), n('v0', '12', 45, 30, 'hot')]),
      s(5, 'total becomes 12. No error happened, so Python skips the except block.', [...q(1), ...z(12, 'good')]),
      s([4, 5], 'Now int("abc"). This cannot become a number, so Python raises a ValueError.', [...q(2), ...z(12), n('v1', '"abc"', 45, 30, 'bad')]),
      s([6, 7], 'Without try, the program would stop here. Instead, Python jumps to except and runs line 7.', [...q(2), ...z(12), n('v1', '"abc"', 45, 80, 'bad'), n('sk', 'skipped', 72, 80, 'lab')], 'Skipped abc'),
      s([4, 5], 'The loop carries on with "5", which works.', [...z(12), n('v2', '5', 45, 30, 'hot')], 'Skipped abc'),
      s(8, 'The program reaches the end with the two good values added up.', [...z(17, 'good')], 'Skipped abc\n17')
    ],
    notes: [
      ['Read an error from the bottom', 'The last line has the error type and the reason. The lines above show where it happened.', 'print(int("7") + 1)\n# int("seven") ends with this line:\n# ValueError: invalid literal for int() with base 10: \'seven\''],
      ['Errors you will meet most', 'NameError: unknown name. TypeError: wrong kind of value. IndexError: position does not exist. KeyError: key does not exist. ZeroDivisionError: divided by zero.', 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")'],
      ['Read and write files', 'with closes the file for you, even when an error happens.', 'with open("notes.txt", "w") as f:\n    f.write("first line")\n\nwith open("notes.txt") as f:\n    print(f.read())']
    ],
    mistake: ['try:\n    total = pric * 2\nexcept:\n    pass', 'An except without an error name hides every problem, even this spelling mistake. Always name the error you expect, such as except ValueError.'],
    qs: [
      { t: 'mc', q: 'Which error does this cause?', code: 'items = [1, 2]\nprint(items[5])', o: ['KeyError', 'IndexError', 'NameError', 'ValueError'], a: 1, err: 1, why: 'The list has only indexes 0 and 1, so position 5 does not exist.' },
      { t: 'out', q: 'What does this print? Type every line.', code: 'try:\n    print("A")\n    x = int("hi")\n    print("B")\nexcept ValueError:\n    print("C")', a: 'A\nC', why: 'A prints, then int("hi") fails. Python leaves the try block at once, so B never prints.' },
      { t: 'mc', q: 'Which error does this cause?', code: 'print("Age: " + 20)', o: ['ValueError', 'SyntaxError', 'NameError', 'TypeError'], a: 3, err: 1, why: 'Text and a number cannot be joined with +. The types do not match.' },
      { t: 'fill', q: 'Fill the blank so the program prints: No such key', code: 'd = {"a": 1}\ntry:\n    print(d["b"])\nexcept ___:\n    print("No such key")', a: ['KeyError'], exp: 'No such key', why: 'A missing dictionary key raises KeyError.' }
    ],
    task: { q: 'Write a function safe_divide(a, b) that returns a / b. If b is 0, it should return None instead of crashing.', start: 'def safe_divide(a, b):\n    return a / b\n\nprint(safe_divide(10, 4))\nprint(safe_divide(10, 0))', hint: 'Put the return inside try, and catch ZeroDivisionError.', sol: 'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n\nprint(safe_divide(10, 4))\nprint(safe_divide(10, 0))', check: 'f=ns["safe_divide"]\nassert f(10,4)==2.5, "safe_divide(10, 4) should return 2.5."\nassert f(1,0) is None, "safe_divide(1, 0) should return None."' }
  });
}

/* ---------- NUMPY ---------- */
{
  const X = i => 38 + i * 21, A = (id, lab, v, y, c = []) => [n(id + 'l', lab, 13, y, 'lab'), ...v.map((x, i) => n(id + i, x, X(i), y, c[i] ?? '', 16))];
  LESSONS.push({
    name: 'NumPy', title: 'NumPy works on many numbers at once', stage: 'Data science',
    intro: 'NumPy adds the array, a fast container for numbers. With a list you need a loop. With an array you write the calculation once and it applies to every number. Most Python data tools are built on it.',
    code: 'import numpy as np\nprices = np.array([10, 20, 30])\nnew = prices * 2\nprint(new)\nprint(new.mean())\nbig = new[new > 30]\nprint(big)',
    steps: [
      s([1, 2], 'An array looks like a list, but every item has the same type.', A('p', 'prices', [10, 20, 30], 20)),
      s(3, 'Multiply the array by 2. No loop is needed: the calculation reaches every item.', [...A('p', 'prices', [10, 20, 30], 20, ['hot', 'hot', 'hot']), ...[0, 1, 2].map(i => n('x' + i, '* 2', X(i), 38, 'lab'))]),
      s([3, 4], 'The result is a new array of the same length. The original has not changed.', [...A('p', 'prices', [10, 20, 30], 20), ...A('q', 'new', [20, 40, 60], 48, ['good', 'good', 'good'])], '[20 40 60]'),
      s(5, 'mean() brings all the numbers together into one average.', [...A('q', 'new', [20, 40, 60], 48, ['hot', 'hot', 'hot']), n('m', '40.0', 59, 80, 'good', 18)], '[20 40 60]\n40.0', [0, 1, 2].map(i => ['m' + i, X(i), 57, 59, 70])),
      s(6, 'new > 30 asks the question of every item and gives a True or False for each.', [...A('q', 'new', [20, 40, 60], 34), ...A('b', '> 30', ['False', 'True', 'True'], 60, ['bad', 'good', 'good'])], '[20 40 60]\n40.0'),
      s([6, 7], 'Using those answers as a filter keeps only the True positions. This is called a mask.', [...A('q', 'new', [20, 40, 60], 34, ['dim', '', '']), n('kl', 'big', 13, 78, 'lab'), n('k1', 40, X(1), 78, 'good', 16), n('k2', 60, X(2), 78, 'good', 16)], '[20 40 60]\n40.0\n[40 60]')
    ],
    notes: [
      ['Install it once', 'NumPy is a separate download. Run the pip line in a terminal, not inside Python. In this page it loads by itself.', '# in a terminal:\n# python -m pip install numpy pandas matplotlib scikit-learn'],
      ['Arrays can have rows and columns', 'shape tells you the size as (rows, columns). axis=0 works down each column.', 'import numpy as np\nm = np.array([[1, 2, 3], [4, 5, 6]])\nprint(m.shape)\nprint(m.sum(axis=0))'],
      ['Make arrays quickly', 'arange works like range. linspace gives evenly spaced points, and it includes the end number.', 'import numpy as np\nprint(np.arange(0, 10, 2))\nprint(np.linspace(0, 1, 5))']
    ],
    mistake: ['print([10, 20] * 2)', 'With a plain list, * 2 repeats the list: [10, 20, 10, 20]. Convert it with np.array() first if you want to do maths.'],
    qs: [
      { t: 'mc', q: 'What does this print?', code: 'import numpy as np\na = np.array([1, 2, 3])\nprint(a + 10)', o: ['[1 2 3 10]', '16', '[11 12 13]', 'An error'], a: 2, run: 1, why: 'The addition applies to every item in the array.' },
      { t: 'out', q: 'What does this print?', code: 'import numpy as np\na = np.array([4, 9, 2, 7])\nprint((a > 3).sum())', a: '3', why: 'a > 3 gives True, True, False, True. True counts as 1, so the sum counts how many passed.' },
      { t: 'mc', q: 'A table has 100 rows and 4 columns. What is its shape?', o: ['(4, 100)', '(100, 4)', '400', '(100)'], a: 1, why: 'Shape is always rows first, then columns.' },
      { t: 'fill', q: 'Fill the blank to keep only the values of at least 50.', code: 'import numpy as np\na = np.array([40, 50, 60])\nprint(a[a ___ 50])', a: ['>='], exp: '[50 60]', why: '"At least" includes 50 itself, so use >=.' }
    ],
    task: { q: 'Convert the temperatures from Celsius to Fahrenheit without a loop. The formula is C * 9 / 5 + 32. Store the result in f and print it.', start: 'import numpy as np\nc = np.array([0, 25, 100])\n', hint: 'Write the formula with the array c directly.', sol: 'import numpy as np\nc = np.array([0, 25, 100])\nf = c * 9 / 5 + 32\nprint(f)', check: 'import numpy as np\nassert "f" in ns, "Store the result in f."\nassert np.allclose(ns["f"],[32,77,212]), "f should be 32, 77 and 212."\nassert out.strip(), "Remember to print f."\nassert "for " not in src, "That works. Now try it without a loop."' }
  });
}

/* ---------- PANDAS ---------- */
{
  const R = [['Ana', 5, 80], ['Ben', 2, 65], ['Carla', 8, 95], ['Dan', 1, 50]], CX = [22, 48, 74], keep = [0, 2];
  const T = (cc = () => '', yy = i => 32 + i * 18, rows = [0, 1, 2, 3]) => [...['name', 'hours', 'score'].map((h, j) => n('h' + j, h, CX[j], 13, 'lab')), ...rows.flatMap(i => R[i].map((v, j) => n(`c${i}${j}`, v, CX[j], yy(i), cc(i, j), 23)))];
  LESSONS.push({
    name: 'pandas', title: 'pandas gives you tables', stage: 'Data science',
    intro: 'A DataFrame is a table with named columns, like a spreadsheet you control with code. You load data into it, pick columns, filter rows and calculate results.',
    code: 'import pandas as pd\ndf = pd.DataFrame({\n    "name": ["Ana", "Ben", "Carla", "Dan"],\n    "hours": [5, 2, 8, 1],\n    "score": [80, 65, 95, 50]})\npassed = df[df["score"] >= 75]\nprint(passed["name"].tolist())\nprint(passed["score"].mean())',
    steps: [
      s([2, 3, 4, 5], 'Each key becomes a column and each list fills it. df is now a table with 4 rows.', T()),
      s(6, 'df["score"] picks out one column. A single column is called a Series.', T((i, j) => j === 2 ? 'hot' : 'dim')),
      s(6, 'Python compares every score with 75. Two rows pass and two do not.', T((i, j) => j === 2 ? (keep.includes(i) ? 'good' : 'bad') : '')),
      s(6, 'Only the rows that passed go into the new table.', T(() => 'good', i => i === 0 ? 38 : 60, keep)),
      s(7, 'Now pick the name column of the filtered table.', T((i, j) => j === 0 ? 'hot' : 'dim', i => i === 0 ? 38 : 60, keep), "['Ana', 'Carla']"),
      s(8, 'The mean of 80 and 95 is 87.5.', [...T((i, j) => j === 2 ? 'hot' : 'dim', i => i === 0 ? 38 : 60, keep), n('m', '87.5', 74, 86, 'good', 23)], "['Ana', 'Carla']\n87.5")
    ],
    notes: [
      ['Load your own file', 'Most projects start from a CSV or Excel file. Then look at the first rows before anything else.', '# df = pd.read_csv("students.csv")\n# df.head()      first 5 rows\n# df.info()      columns, types, missing values\n# df.describe()  quick statistics'],
      ['Add a calculated column', 'The calculation runs on every row, just like a NumPy array.', 'import pandas as pd\ndf = pd.DataFrame({"price": [10, 20], "qty": [3, 2]})\ndf["total"] = df["price"] * df["qty"]\nprint(df)'],
      ['Sort and combine filters', 'Put each condition in brackets. Use & for and, | for or.', 'import pandas as pd\ndf = pd.DataFrame({"n": ["a", "b", "c"], "x": [3, 9, 6]})\nprint(df[(df["x"] > 2) & (df["x"] < 8)].sort_values("x", ascending=False))']
    ],
    mistake: ['df[df["score"] > 60 and df["score"] < 90]', 'and does not work on whole columns. Use & and put brackets around each condition: df[(df["score"] > 60) & (df["score"] < 90)].'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'import pandas as pd\ndf = pd.DataFrame({"x": [1, 5, 9]})\nprint(len(df[df["x"] > 3]))', a: '2', why: 'Two rows, 5 and 9, are greater than 3.' },
      { t: 'mc', q: 'You have just loaded a new CSV file. What should you do first?', o: ['Train a model', 'Delete rows that look odd', 'Look at it with head() and info()', 'Draw every possible chart'], a: 2, why: 'You need to know the columns, types and missing values before you change or analyse anything.' },
      { t: 'mc', q: 'What does df["score"] give you?', o: ['The first row', 'One column, called a Series', 'A new file', 'The column name'], a: 1, why: 'Square brackets with a column name select that column.' },
      { t: 'order', q: 'Build a program that prints the highest price.', lines: ['import pandas as pd', 'df = pd.DataFrame({"price": [30, 75, 50]})', 'top = df["price"].max()', 'print(top)'], exp: '75', why: 'Import the library, build the table, calculate, then show the result.' }
    ],
    task: { q: 'Add a column named total that is price times qty. Then print the name of the product with the largest total.', start: 'import pandas as pd\ndf = pd.DataFrame({\n    "name": ["pen", "bag", "book"],\n    "price": [10, 400, 150],\n    "qty": [100, 2, 6]})\n', hint: 'After sort_values("total", ascending=False), the first name is .iloc[0].', sol: 'import pandas as pd\ndf = pd.DataFrame({\n    "name": ["pen", "bag", "book"],\n    "price": [10, 400, 150],\n    "qty": [100, 2, 6]})\ndf["total"] = df["price"] * df["qty"]\nprint(df.sort_values("total", ascending=False)["name"].iloc[0])', check: 'd=ns["df"]\nassert "total" in d.columns, "Add a column named total."\nassert sorted(d["total"])==[800,900,1000], "total should be price times qty for each row."\nassert out.strip().splitlines() and out.strip().splitlines()[-1].strip()=="pen", "The last line printed should be the name of the top product."' }
  });
}

/* ---------- CLEAN & GROUP ---------- */
{
  const R = [['Red', '10'], ['Blue', 'NaN'], ['Red', '30'], ['Blue', '20'], ['Blue', '5']];
  const T = (cf = () => '', pos = i => [16, 40, 28 + i * 15.5], rows = [0, 1, 2, 3, 4]) => rows.flatMap(i => { const [a, b, y] = pos(i); return [n('t' + i, R[i][0], a, y, cf(i), 21), n('p' + i, R[i][1], b, y, cf(i), 18)]; });
  const H = [n('h1', 'team', 16, 12, 'lab'), n('h2', 'points', 40, 12, 'lab')], ok = [0, 2, 3, 4];
  const slot = { 0: [14, 36, 30], 2: [14, 36, 46], 3: [64, 86, 30], 4: [64, 86, 46] };
  LESSONS.push({
    name: 'Data cleaning', title: 'Clean the data, then group it', stage: 'Data science',
    intro: 'Real tables have gaps, repeated rows and spelling differences. Data workers spend a lot of their time fixing these. Once the table is clean, groupby answers questions such as "what is the total for each team?"',
    code: 'import pandas as pd\ndf = pd.DataFrame({\n    "team": ["Red", "Blue", "Red", "Blue", "Blue"],\n    "points": [10, None, 30, 20, 5]})\ndf = df.dropna()\ntotals = df.groupby("team")["points"].sum()\nprint(totals["Red"])\nprint(totals["Blue"])',
    steps: [
      s([2, 3, 4], 'Five rows, and one has no points. pandas shows the gap as NaN, which means "not a number".', [...H, ...T(i => i === 1 ? 'bad' : '')]),
      s(5, 'dropna() removes every row that has a gap.', [...H, ...T(() => '', i => [16, 40, 28 + ok.indexOf(i) * 15.5], ok)]),
      s(6, 'groupby("team") splits the rows into one pile for each team.', T(i => i % 4 === 0 && i ? 'hot' : i === 3 ? 'hot' : '', i => slot[i], ok)),
      s(6, 'sum() then squeezes each pile into a single number.', [...T(() => 'dim', i => slot[i], ok), n('s1', '40.0', 25, 76, 'good', 24), n('s2', '25.0', 75, 76, 'good', 24)], '', [['a', 25, 55, 25, 66], ['b', 75, 55, 75, 66]]),
      s([7, 8], 'The result has one value for each team. This is called split, apply, combine.', [n('k1', 'Red', 25, 40, '', 24), n('k2', 'Blue', 75, 40, 'hot', 24), n('s1', '40.0', 25, 64, 'good', 24), n('s2', '25.0', 75, 64, 'good', 24)], '40.0\n25.0')
    ],
    notes: [
      ['Find the gaps first', 'Count missing values in each column before you decide what to do.', 'import pandas as pd\ndf = pd.DataFrame({"a": [1, None, 3], "b": [None, None, 6]})\nprint(df.isna().sum())'],
      ['Remove or fill?', 'Removing rows loses data. Filling adds values that nobody measured. sum() and mean() in pandas skip gaps by themselves, so you do not always need either. Choose on purpose and write down what you did.', 'import pandas as pd\ns = pd.Series([10, None, 30])\nprint(s.fillna(s.median()).tolist())'],
      ['Fix repeated rows and messy text', 'The same team typed three ways would become three groups.', 'import pandas as pd\nt = pd.Series([" red", "Red", "RED "])\nprint(t.str.strip().str.title().unique().tolist())']
    ],
    mistake: ['df.dropna()\nprint(len(df))', 'dropna() returns a new table and leaves df as it was. Save the result: df = df.dropna().'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'import pandas as pd\ns = pd.Series([4, None, 6])\nprint(s.isna().sum())', a: '1', why: 'isna() marks the gaps as True, and sum() counts them.' },
      { t: 'mc', q: 'A salary column has a few gaps and one extremely high value. Which fill value distorts the data least?', o: ['0', 'The mean', 'The maximum', 'The median'], a: 3, why: 'One extreme value pulls the mean up. The median is the middle value, so it hardly moves. Zero would claim that people earn nothing.' },
      { t: 'mc', q: 'Which line gives the average price for each city?', o: ['df["price"].mean()', 'df.groupby("city")["price"].mean()', 'df.groupby("price")["city"].mean()', 'df["city"].mean()'], a: 1, why: 'Group by the category you want one answer for, then pick the number column to average.' },
      { t: 'fill', q: 'Fill the blank to remove repeated rows, so this prints 2.', code: 'import pandas as pd\ndf = pd.DataFrame({"x": [1, 1, 2]})\nprint(len(df.___()))', a: ['drop_duplicates'], exp: '2', why: 'drop_duplicates() keeps the first copy of each repeated row.' }
    ],
    task: { q: 'The city names are messy and one sale is missing. Clean the city column with strip and title, drop the row with the gap, and print total sales for each city.', start: 'import pandas as pd\ndf = pd.DataFrame({\n    "city": ["cebu ", "Cebu", "DAVAO", "davao"],\n    "sales": [100, 50, None, 70]})\n', hint: 'df["city"] = df["city"].str.strip().str.title() fixes the names.', sol: 'import pandas as pd\ndf = pd.DataFrame({\n    "city": ["cebu ", "Cebu", "DAVAO", "davao"],\n    "sales": [100, 50, None, 70]})\ndf["city"] = df["city"].str.strip().str.title()\ndf = df.dropna()\nprint(df.groupby("city")["sales"].sum())', check: 'd=ns["df"]\nassert set(d["city"])=={"Cebu","Davao"}, "The city column should contain only Cebu and Davao. It has: %s." % ", ".join(sorted(map(repr,set(d["city"]))))\nassert d["sales"].isna().sum()==0, "One sales value is still missing. Save the result: df = df.dropna()."\nassert "150" in out and "70" in out, "Print the totals. Cebu should be 150 and Davao 70."' }
  });
}

/* ---------- CHARTS & STATS ---------- */
{
  const Y = v => 84 - v * 0.4, X = i => 14 + i * 15;
  const B = (a, c = () => '') => a.flatMap((v, i) => [n('b' + i, '', X(i), 84, 'bar ' + c(i), 10, v * 0.4), n('t' + i, v, X(i), 91, 'lab')]);
  const mean = v => ['mean', 6, Y(v), 80, Y(v), 'hotline'], med = v => ['med', 6, Y(v), 80, Y(v), 'dash'];
  const a = [60, 70, 70, 80], b = [...a, 170];
  LESSONS.push({
    name: 'Charts and stats', title: 'Summaries can mislead, so draw it', stage: 'Data science',
    intro: 'Statistics squeeze many numbers into a few. The mean and the median both describe a "typical" value, but they react differently to extreme values. A chart shows you which one to trust.',
    code: 'import numpy as np\nminutes = np.array([60, 70, 70, 80])\nprint(minutes.mean())\nminutes = np.append(minutes, 170)\nprint(minutes.mean())\nprint(np.median(minutes))',
    steps: [
      s([1, 2], 'Four people wrote down how many minutes they studied. Each bar is one person.', B(a)),
      s(3, 'The mean is the total divided by the count: 280 / 4 = 70. It describes this group well.', [...B(a), n('ml', 'mean 70', 90, Y(70), 'lab')], '70.0', [mean(70)]),
      s(4, 'A fifth person studied for 170 minutes. A value far from the others is called an outlier.', [...B(b, i => i === 4 ? 'bad' : ''), n('ml', 'mean 70', 90, Y(70), 'lab')], '70.0', [mean(70)]),
      s(5, 'The mean jumps to 90. Four of the five people studied less than that, so it is no longer typical.', [...B(b, i => i === 4 ? 'bad' : ''), n('ml', 'mean 90', 90, Y(90), 'lab')], '70.0\n90.0', [mean(90)]),
      s(6, 'The median is the middle value after sorting. With an even count, it is the average of the middle two. It stays at 70, because one outlier barely affects it.', [...B(b, i => i === 4 ? 'bad' : i === 2 ? 'hot' : ''), n('ml', 'mean 90', 90, Y(98), 'lab'), n('dl', 'median 70', 90, Y(66), 'lab')], '70.0\n90.0\n70.0', [mean(90), med(70)])
    ],
    notes: [
      ['Match the chart to the question', 'Compare groups: bar chart. Change over time: line chart. Relationship between two numbers: scatter plot. Shape of one column: histogram.', 'import matplotlib.pyplot as plt\nplt.bar(["Red", "Blue"], [40, 25])\nplt.title("Points per team")\nplt.ylabel("Points")\nplt.show()'],
      ['Measure the spread', 'Standard deviation tells you how far values usually are from the mean. Two groups can share a mean and be very different. NumPy and pandas use slightly different formulas by default, so their answers can differ a little.', 'import numpy as np\nprint(np.std([50, 50, 50]))\nprint(np.std([0, 50, 100]).round(1))'],
      ['Correlation is not cause', 'Correlation runs from -1 to 1 and tells you how closely two things follow a straight line together. It does not tell you why. Ice cream sales and sunburn both rise in hot weather.', 'import numpy as np\nprint(np.corrcoef([1, 2, 3], [2, 4, 6])[0, 1].round(2))']
    ],
    mistake: ['plt.bar(teams, points)\nplt.ylim(90, 100)', 'Bars that do not start at 0 make small differences look huge. Start a bar chart at 0 and label both axes.'],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'import numpy as np\nprint(np.median([1, 100, 3]))', a: '3.0', alt: ['3'], why: 'Sorted, the values are 1, 3, 100. The middle one is 3. NumPy shows it as 3.0.' },
      { t: 'mc', q: 'You want to see how monthly sales changed over two years. Which chart fits best?', o: ['Pie chart', 'Line chart', 'Histogram', 'Scatter plot'], a: 1, why: 'A line shows change over time. 24 pie slices would be impossible to compare.' },
      { t: 'mc', q: 'A company says its average salary is 90,000, but most staff earn about 40,000. What is the best explanation?', o: ['The mean was calculated wrongly', 'A few very high salaries pull the mean up', 'The median must also be 90,000', 'Most staff are lying'], a: 1, why: 'Outliers move the mean. The median would show about 40,000 and describe most staff better.' },
      { t: 'mc', q: 'Students who sleep more also get higher scores in your data. What can you conclude?', o: ['Sleep causes higher scores', 'Higher scores cause sleep', 'Nothing at all', 'They move together, but the cause is not proven'], a: 3, why: 'Something else, such as less stress, could affect both. You would need an experiment or careful extra evidence.' }
    ],
    task: { q: 'Draw a bar chart of the three subjects. Give it a title and a label for the y axis.', start: 'import matplotlib.pyplot as plt\nsubjects = ["Math", "Science", "English"]\nscores = [78, 85, 91]\n\n\nplt.show()', hint: 'You need plt.bar(...), plt.title(...) and plt.ylabel(...).', sol: 'import matplotlib.pyplot as plt\nsubjects = ["Math", "Science", "English"]\nscores = [78, 85, 91]\nplt.bar(subjects, scores)\nplt.title("Average score by subject")\nplt.ylabel("Score")\nplt.show()', check: 'import matplotlib.pyplot as plt\nax=plt.gca()\nh=[p.get_height() for p in ax.patches]\nassert h==[78,85,91], "Draw the three scores with plt.bar(subjects, scores)."\nassert ax.get_title(), "Add a title with plt.title()."\nassert ax.get_ylabel(), "Add a y axis label with plt.ylabel()."' }
  });
}

/* ---------- MACHINE LEARNING ---------- */
{
  const P = [[1, 52], [2, 58], [3, 71], [4, 74], [5, 85]], X = h => 6 + h * 12.5, Y = v => 88 - (v - 40) * 1.35, f = h => 43.4 + 8.2 * h;
  const ax = [n('xl', 'hours studied', 50, 95, 'lab'), n('yl', 'score', 9, 6, 'lab')], axis = ['ax', 6, 88, 96, 88, 'thin'];
  const D = c => P.map(([h, v], i) => n('d' + i, '', X(h), Y(v), 'dot ' + (c || '')));
  const gaps = g => P.map(([h, v], i) => ['g' + i, X(h), Y(v), X(h), Y(g(h)), 'gap']);
  LESSONS.push({
    name: 'Machine learning', title: 'Machine learning finds the pattern', stage: 'Data science',
    intro: 'In machine learning you give the computer examples and it finds the pattern. Linear regression is one of the simplest models: it finds the straight line that passes closest to the points, then uses that line to predict new values.',
    code: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nhours = np.array([[1], [2], [3], [4], [5]])\nscores = np.array([52, 58, 71, 74, 85])\nmodel = LinearRegression()\nmodel.fit(hours, scores)\nguess = model.predict([[6]])\nprint(round(guess[0], 1))',
    steps: [
      s([3, 4], 'Five students. Each dot shows the hours one student studied and the score they got.', [...ax, ...D()], '', [axis]),
      s(5, 'The model is a line. Suppose it guesses the same score, 68, for everybody.', [...ax, ...D()], '', [axis, ['m', X(0.5), Y(68), X(5.5), Y(68), 'hotline']]),
      s(6, 'The dashed gaps are the errors: how far each real score is from the line. This line is a poor fit.', [...ax, ...D()], '', [axis, ['m', X(0.5), Y(68), X(5.5), Y(68), 'hotline'], ...gaps(() => 68)]),
      s(6, 'fit() finds the line that makes the squared errors as small as possible. scikit-learn calculates it directly.', [...ax, ...D()], '', [axis, ['m', X(0.5), Y(f(0.5)), X(5.5), Y(f(5.5)), 'hotline'], ...gaps(f)]),
      s(7, 'To predict 6 hours, follow the line further. The model has never seen this student.', [...ax, ...D('dim'), n('p', '', X(6), Y(f(6)), 'dot hot')], '', [axis, ['m', X(0.5), Y(f(0.5)), X(6), Y(f(6)), 'hotline'], ['u', X(6), 88, X(6), Y(f(6)), 'gap']]),
      s(8, 'The prediction is 92.6. It is an estimate, and it gets less reliable the further you go from the data.', [...ax, ...D('dim'), n('p', '', X(6), Y(f(6)), 'dot hot'), n('pl', '92.6', X(6) + 11, Y(f(6)), 'good')], '92.6', [axis, ['m', X(0.5), Y(f(0.5)), X(6), Y(f(6)), 'hotline'], ['u', X(6), 88, X(6), Y(f(6)), 'gap']])
    ],
    notes: [
      ['Always test on data the model has not seen', 'Keep some rows aside. A score on the training rows only tells you what the model remembers.', 'import numpy as np\nfrom sklearn.model_selection import train_test_split\nX = np.arange(10).reshape(-1, 1)\ny = X.ravel() * 2\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=1)\nprint(len(X_train), len(X_test))'],
      ['Overfitting', 'A model that memorises its examples does very well in training and badly on new data. A large gap between the two scores is the warning sign.', '# training score 0.99, test score 0.61\n# the model memorised instead of learning'],
      ['Two common kinds of prediction', 'Regression predicts a number, such as a price. Classification predicts a category, such as pass or fail.', 'from sklearn.tree import DecisionTreeClassifier\nm = DecisionTreeClassifier(random_state=0)\nm.fit([[1], [2], [8], [9]], ["fail", "fail", "pass", "pass"])\nprint(m.predict([[7]])[0])']
    ],
    mistake: ['model.fit(X, y)\nprint(model.score(X, y))', 'This tests the model on the same rows it learned from, so the score looks better than it should. Fit on X_train and score on X_test.'],
    qs: [
      { t: 'mc', q: 'You want to predict whether an email is spam or not spam. What kind of problem is this?', o: ['Regression', 'Classification', 'Sorting', 'Cleaning'], a: 1, why: 'The answer is a category, not a number.' },
      { t: 'mc', q: 'A model scores 99% on training data and 60% on test data. What happened?', o: ['It is ready to use', 'The test data is wrong', 'It is overfitting', 'It needs no more data'], a: 2, why: 'It memorised the training examples and does not work well on new ones.' },
      { t: 'mc', q: 'The line is score = 43.4 + 8.2 * hours. What does 8.2 mean?', o: ['The lowest possible score', 'Each extra hour goes with about 8.2 more points', 'The model is 8.2% wrong', 'Students study for 8.2 hours'], a: 1, why: '8.2 is the slope: how much the prediction changes when hours goes up by 1.' },
      { t: 'order', q: 'Put the steps of a prediction in order. The lines continue from existing X_train, y_train and X_test.', lines: ['model = LinearRegression()', 'model.fit(X_train, y_train)', 'guess = model.predict(X_test)', 'print(guess)'], pre: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nX_train=np.array([[1],[2]]);y_train=np.array([1,2]);X_test=[[3]]\n', why: 'Create the model, learn from the training data, predict on new data, then look at the result.' }
    ],
    task: { q: 'A shop recorded ad spending and sales. Train a LinearRegression on the data and print the predicted sales for spending of 60, rounded to 0 decimals.', start: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nspend = np.array([[10], [20], [30], [40]])\nsales = np.array([120, 190, 310, 380])\n', hint: 'Create the model, call fit(spend, sales), then predict([[60]]).', sol: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nspend = np.array([[10], [20], [30], [40]])\nsales = np.array([120, 190, 310, 380])\nmodel = LinearRegression()\nmodel.fit(spend, sales)\nprint(round(model.predict([[60]])[0]))', check: 'assert "predict" in src and "fit" in src, "Use fit() and then predict()."\nassert "565" in out, "The prediction for 60 should be 565."' }
  });
}

/* ---------- FINAL TEST ---------- */
const FINAL = {
  name: 'Final test', title: 'Final test and project', stage: 'Finish',
  intro: 'Ten random questions from the whole course, then one small data project from start to finish. If a question is difficult, go back to its lesson and watch the animation again.',
  qs: [
    { t: 'out', q: 'Variables. What does this print?', code: 'a = 3\nb = a + 2\na = 10\nprint(a, b)', a: '10 5', why: 'b was calculated when a was still 3. Changing a later does not recalculate b.' },
    { t: 'mc', q: 'Strings. What does this print?', code: 'w = "science"\nprint(w[-3:])', o: ['sci', 'nce', 'enc', 'ce'], a: 1, run: 1, why: 'Start at the third character from the end and go to the end.' },
    { t: 'out', q: 'Loops and decisions. What does this print?', code: 'total = 0\nfor i in range(1, 7):\n    if i % 2 == 0:\n        total += i\nprint(total)', a: '12', why: 'The even numbers from 1 to 6 are 2, 4 and 6. Their sum is 12.' },
    { t: 'order', q: 'Lists. Build a program that prints the largest number.', lines: ['nums = [4, 11, 7]', 'biggest = nums[0]', 'for x in nums:', '    if x > biggest:', '        biggest = x', 'print(biggest)'], exp: '11', why: 'Start with the first item, then replace it each time you find something larger.' },
    { t: 'out', q: 'Dictionaries. What does this print?', code: 'c = {}\nfor x in ["a", "b", "a"]:\n    c[x] = c.get(x, 0) + 1\nprint(c["a"])', a: '2', why: '"a" appears twice, and each time its count goes up by 1.' },
    { t: 'mc', q: 'Functions. What does this print?', code: 'def f(x):\n    print(x)\n\ny = f(3)\nprint(y)', o: ['3', '3 and then 3', '3 and then None', 'An error'], a: 2, why: 'The function prints 3 but has no return, so y is None.' },
    { t: 'out', q: 'NumPy. What does this print?', code: 'import numpy as np\na = np.array([5, 15, 25])\nprint(a[a > 10].sum())', a: '40', why: 'The mask keeps 15 and 25. Their sum is 40.' },
    { t: 'mc', q: 'pandas. Which line keeps the rows where age is over 18 and city is Cebu?', o: ['df[df["age"] > 18 and df["city"] == "Cebu"]', 'df["age" > 18 & "city" == "Cebu"]', 'df[(df["age"] > 18) & (df["city"] == "Cebu")]', 'df.age > 18, df.city = "Cebu"'], a: 2, why: 'Use & between columns, and put each condition in its own brackets.' },
    { t: 'mc', q: 'Statistics. House prices are 2, 2, 3, 3 and 40 million. Which number describes a typical house best?', o: ['Mean: 10 million', 'Median: 3 million', 'Maximum: 40 million', 'Sum: 50 million'], a: 1, why: 'The house at 40 million is an outlier. It pulls the mean far above four of the five prices.' },
    { t: 'mc', q: 'Machine learning. Why do we split data into training and test sets?', o: ['To make training faster', 'To check the model on data it has not seen', 'To remove missing values', 'Because Python requires it'], a: 1, why: 'Only unseen data can tell you how the model will behave on new cases.' }
  ],
  task: {
    q: 'Project: a teacher wants to know whether attendance goes with scores. Clean the table by dropping rows with gaps. Print the mean score for each section. Then draw a scatter plot of attendance and score with labels on both axes. The numbers are sample data.',
    start: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\n    "section": ["A", "A", "B", "B", "A", "B"],\n    "attendance": [95, 80, 60, 90, None, 70],\n    "score": [92, 81, 65, 88, 75, 72]})\n\n# 1. clean\n\n# 2. mean score for each section\n\n# 3. scatter plot with labels\n\nplt.show()',
    hint: 'Step 2 is df.groupby("section")["score"].mean(). Step 3 starts with plt.scatter(df["attendance"], df["score"]).',
    sol: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\n    "section": ["A", "A", "B", "B", "A", "B"],\n    "attendance": [95, 80, 60, 90, None, 70],\n    "score": [92, 81, 65, 88, 75, 72]})\n\ndf = df.dropna()\nprint(df.groupby("section")["score"].mean())\nplt.scatter(df["attendance"], df["score"])\nplt.xlabel("Attendance (%)")\nplt.ylabel("Score")\nplt.title("Attendance and score")\nplt.show()',
    check: 'import matplotlib.pyplot as plt\nd=ns["df"]\nassert len(d)==5, "After cleaning, df should have 5 rows. It has %d." % len(d)\nassert "86.5" in out and "75.0" in out, "Print the mean score for each section. A should be 86.5 and B 75.0."\nax=plt.gca()\nassert ax.collections, "Draw the points with plt.scatter()."\nassert ax.get_xlabel() and ax.get_ylabel(), "Label both axes with plt.xlabel() and plt.ylabel()."'
  }
};
