// Extra lessons (28 and up): optional, outside the main path. need: the lesson to finish first. learn: links for "Learn more". Same format as lessons.js.
// Code that holds a backslash is written with R (String.raw).
const EXTRAS = [];
{
const R = String.raw, W3 = 'https://www.w3schools.com/python/', add = l => EXTRAS.push({ stage: 'Extra lesson', ...l });

/* ---------- TURTLE ---------- */
{
  const P = [[30, 80], [70, 80], [70, 24], [30, 24]], col = n('pen', 'pen: blue, 4 wide', 50, 52, 'lab');
  const at = (k, extra = []) => [n('t', '🐢', P[k % 4][0], P[k % 4][1], 'hot', 10), ...extra], line = k => [0, 1, 2, 3].slice(0, k).map(i => ['l' + i, ...P[i], ...P[(i + 1) % 4], i === k - 1 ? 'hotline' : '']);
  add({
    name: 'Turtle drawing', title: 'Draw pictures with a turtle', need: 5,
    intro: 'Turtle is a drawing tool that comes with Python. You steer a small turtle with a pen: go forward, turn, go forward again. It is a fun way to see what a loop really does.',
    code: 'import turtle\n\nt = turtle.Turtle()\nt.pensize(4)\nt.color("blue")\nfor side in range(4):\n    t.forward(100)\n    t.left(90)\nturtle.done()', noRun: true,
    steps: [
      s(3, 'A new turtle waits on the page. It looks to the right, and its pen is down.', at(0)),
      s([4, 5], 'We choose the pen: blue, and 4 points wide.', at(0, [col])),
      s([6, 7], 'forward(100) moves the turtle 100 steps, and the pen draws a line.', at(1, [col]), '', line(1)),
      s(8, 'left(90) turns the turtle on the spot. Nothing is drawn, but now it looks up.', at(1, [col, n('d', 'looks up', 86, 80, 'lab')]), '', line(1)),
      s([6, 7], 'The loop repeats. Forward again makes the second side.', at(2, [col]), '', line(2)),
      s([6, 7, 8], 'Turn, and draw the third side.', at(3, [col]), '', line(3)),
      s([6, 7, 8], 'The last side brings the turtle back to the start. Four turns of 90 make 360, one full circle.', at(4, [col]), '', line(4)),
      s(9, 'done() keeps the window open, so you can look at your square.', at(4, [col]), '', line(4))
    ],
    notes: [
      ['Every regular shape', 'One full turn is 360 degrees. Divide it by the number of sides, and you have the angle for each corner.', 'import turtle\n\nt = turtle.Turtle()\nsides = 6\nfor i in range(sides):\n    t.forward(60)\n    t.left(360 / sides)\nturtle.done()'],
      ['Fill a shape with color', 'Put begin_fill() before the shape and end_fill() after it. The first color is for the pen, and the second one fills the shape.', 'import turtle\n\nt = turtle.Turtle()\nt.color("black", "gold")\nt.begin_fill()\nt.circle(50)\nt.end_fill()\nturtle.done()'],
      ['Move without drawing', 'penup() lifts the pen, and goto() jumps to a place. The middle of the page is 0, 0. With write() you can put text on the page.', 'import turtle\n\nt = turtle.Turtle()\nt.shape("turtle")\nt.penup()\nt.goto(-60, 40)\nt.write("Hello!")\nprint(t.position())\nt.goto(0, 0)\nt.pendown()\nt.dot(20, "red")\nturtle.done()'],
      ['Keys and movement', 'def makes your own command, and you learn more about it in lesson 8. Here go moves the turtle, and ontimer() calls it again and again. That is an animation. onkey() runs it when someone presses a key, and listen() tells the window to wait for keys. On your own computer you see it move. This box shows only the end.', 'import turtle\n\nt = turtle.Turtle()\nscreen = turtle.Screen()\n\ndef go():\n    t.forward(10)\n    if t.xcor() < 100:\n        screen.ontimer(go, 200)  # again, a little later\n\ngo()\nscreen.onkey(go, "Up")\nscreen.listen()\nturtle.done()']
    ],
    mistake: ['for side in range(4):\n    t.forward(100)', 'The turtle never turns, so it draws one long line of 400 steps. Put t.left(90) inside the loop too.'],
    teach: { open: 'Imagine a turtle that walks over the beach with a stick tied to its tail. Wherever it goes, it leaves a line in the sand. Today you are the one who tells it where to go.',
      ask: { 3: 'One side is finished. What must the turtle do before it can draw the next side?', 6: 'We have turned 90 degrees at every corner. How many degrees is that for all four corners together?' },
      close: 'Forward draws, left and right turn, and a loop repeats the sides. To find the angle, divide 360 by the number of sides.' },
    learn: [['Python: turtle', PYDOC + 'library/turtle.html'], ['W3Schools: turtle', W3 + 'python_turtle.asp']],
    qs: [
      { t: 'mc', q: 'You want to draw a shape with 5 equal sides. How far must the turtle turn at every corner?', o: ['72 degrees', '90 degrees', '108 degrees', '5 degrees'], a: 0, why: '360 divided by 5 is 72. The turtle turns by the outside angle, not by the inside angle of 108.' },
      { t: 'mc', q: 'Which command moves the turtle to another place without leaving a line?', o: ['penup() before goto()', 'left() before goto()', 'pensize(1) before goto()', 'pendown() before goto()'], a: 0, why: 'With the pen up, the turtle moves but does not draw.' },
      { t: 'out', q: 'How many lines does the turtle draw? Type the number that is printed.', code: 'import turtle\nt = turtle.Turtle()\nlines = 0\nfor i in range(3):\n    t.forward(50)\n    t.left(120)\n    lines += 1\nprint(lines)', a: '3', why: 'The loop runs three times, and each time the turtle goes forward once.' },
      { t: 'mc', q: 'The turtle looks to the right. You write t.left(90). Where does it look now?', o: ['Down', 'Up', 'Left', 'Still to the right'], a: 1, why: 'left(90) is a quarter turn to its left side. From the right, that is up.' }
    ],
    task: { q: 'Draw a red triangle with three sides of 120 steps each. Use a loop. The turtle must end where it started.', start: 'import turtle\n\nt = turtle.Turtle()\nt.pensize(3)\n# your code here\n\nturtle.done()', hint: 'Choose the color with t.color("red"). Then loop 3 times, go forward 120, and turn 360 / 3 degrees.',
      sol: 'import turtle\n\nt = turtle.Turtle()\nt.pensize(3)\nt.color("red")\nfor side in range(3):\n    t.forward(120)\n    t.left(360 / 3)\n\nturtle.done()',
      check: R`import turtle, math, re
L=[l for l in turtle._lines if math.dist(l[:2],l[2:4])>0.01]
assert L, "Nothing was drawn yet. Use t.forward(120)."
assert len(L)==3, "A triangle has 3 sides, but your turtle drew %d lines." % len(L)
assert all(abs(math.dist(l[:2],l[2:4])-120)<0.5 for l in L), "Every side should be 120 steps long."
assert math.dist(L[0][:2],L[-1][2:4])<0.5, "The turtle did not come back to the start. The angle at each corner should be 360 / 3."
assert all(str(l[4]).lower().replace(" ","") in ("red","#ff0000","#f00","rgb(255,0,0)") for l in L), "Draw the lines in red, with t.color before the loop."
assert re.search(r"(?m)^\s*(for|while)\b",src), "Use a loop for the three sides."` }
  });
}

/* ---------- SHORTCUTS ---------- */
add({
  name: 'Handy shortcuts', title: 'Shorter and clearer decisions', need: 5,
  intro: 'You can already make decisions with if. Here are some small tools that programmers use every day: an if in one line, the value None, an if inside an if, and the rules for what Python calculates first.',
  code: 'score = 82\nresult = "Pass" if score >= 75 else "Retake"\nprint(result)\n\nwinner = None\nif winner is None:\n    print("No winner yet")\n\nage = 15\nticket = True\nif ticket:\n    if age < 18:\n        print("Child ticket")',
  steps: [
    s(1, 'We start with a score of 82.', [n('a', 'score = 82', 22, 18, 'hot', 32)]),
    s(2, 'This is an if in one line. Read it in the middle first: is the score at least 75? Yes, so Python takes the left value.', [n('a', 'score = 82', 22, 18, '', 32), n('q', '>= 75 ?', 54, 18, 'hot', 22), n('y', '"Pass"', 84, 12, 'good', 22), n('z', '"Retake"', 84, 28, 'dim', 24)], '', [['l', 66, 18, 72, 13, 'hotline']]),
    s(3, 'So result is Pass. Four lines of code became one.', [n('a', 'score = 82', 22, 18, '', 32), n('y', 'result = "Pass"', 72, 18, 'good', 46)], 'Pass'),
    s(5, 'None means: there is no value yet. It is not zero, and it is not empty text.', [n('a', 'score = 82', 22, 18, '', 32), n('y', 'result = "Pass"', 72, 18, '', 46), n('w', 'winner = None', 28, 45, 'hot', 42)], 'Pass'),
    s([6, 7], 'To ask whether something is None, use the word is.', [n('a', 'score = 82', 22, 18, '', 32), n('y', 'result = "Pass"', 72, 18, '', 46), n('w', 'winner = None', 28, 45, '', 42), n('x', 'is None: True', 76, 45, 'good', 38)], 'Pass\nNo winner yet'),
    s([9, 10, 11], 'Now two questions, one inside the other. First: is there a ticket? Yes, so we go inside.', [n('a', 'score = 82', 22, 18, '', 32), n('y', 'result = "Pass"', 72, 18, '', 46), n('w', 'winner = None', 28, 45, '', 42), n('o', 'ticket?', 22, 76, 'good', 24)], 'Pass\nNo winner yet'),
    s([12, 13], 'Only then does Python ask about the age. 15 is less than 18, so it is a child ticket.', [n('a', 'score = 82', 22, 18, '', 32), n('y', 'result = "Pass"', 72, 18, '', 46), n('w', 'winner = None', 28, 45, '', 42), n('o', 'ticket?', 22, 76, '', 24), n('i', 'age < 18 ?', 70, 76, 'good', 30)], 'Pass\nNo winner yet\nChild ticket', [['m', 35, 76, 54, 76, 'hotline']])
  ],
  notes: [
    ['What comes first?', 'Multiplication comes before addition, and a comparison comes before not, and, or. Of those three, not is first and or is last. When you are not sure, use brackets.', 'print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(True or False and False)'],
    ['pass means: do nothing', 'A block cannot be empty. Write pass when you want to fill it in later.', 'for day in ["Mon", "Tue"]:\n    if day == "Mon":\n        pass  # I will write this later\n    else:\n        print(day)'],
    ['is and == are different', 'Two equals signs ask: do they look the same? The word is asks: are they the very same thing? Use is for None, and == for almost everything else.', 'a = [1, 2]\nb = [1, 2]\nprint(a == b)\nprint(a is b)'],
    ['Numbers as bits', 'A computer stores numbers as zeros and ones. & keeps the ones that both numbers have, and | keeps the ones of either number. You will not need this often.', 'print(bin(5), bin(3))  # 101 and 11\nprint(5 & 3)\nprint(5 | 3)']
  ],
  mistake: ['count = 0\nif not count:\n    print("No value was given")', 'Zero also counts as False here, so a real count of 0 is treated as missing. To test for a missing value, write if count is None:'],
  teach: { open: 'When you ask a friend, tea or coffee, you do not write a letter about it. You use one short sentence. Python has short sentences too, and today you will learn the most useful ones.',
    ask: { 1: 'The score is 82, and you need 75. Which of the two words will Python choose?', 6: 'There is a ticket, and the age is 15. What will Python print?' },
    close: 'Use the short if for simple choices only. Use the word is for None. And when a calculation looks confusing, brackets make it clear.' },
  learn: [['Python: conditional expressions', PYDOC + 'reference/expressions.html#conditional-expressions'], ['W3Schools: shorthand if', W3 + 'python_if_shorthand.asp'], ['W3Schools: None', W3 + 'python_none.asp']],
  qs: [
    { t: 'out', q: 'What does this print?', code: 'temp = 18\nprint("Warm" if temp > 25 else "Cool")', a: 'Cool', why: '18 is not greater than 25, so Python takes the value after else.' },
    { t: 'mc', q: 'What does this print?', code: 'print(10 - 2 * 3)', o: ['24', '4', '16', 'An error'], a: 1, run: 1, why: 'Multiplication comes first: 2 times 3 is 6, and 10 minus 6 is 4.' },
    { t: 'mc', q: 'What is the best way to check that no answer has been saved yet in the variable answer?', o: ['if answer is None:', 'if answer = None:', 'if answer == 0:', 'if none(answer):'], a: 0, why: 'None is checked with the word is. One equals sign would try to store a value.' },
    { t: 'fill', q: 'Fill in the word that means: do nothing. Then this program runs and prints Done.', code: 'for i in range(3):\n    ___\nprint("Done")', a: ['pass', 'continue', '...'], exp: 'Done', why: 'pass does nothing, but it fills the block, so Python does not complain.' }
  ],
  task: { q: 'For each number from 1 to 6, print the number and the word even or odd, such as 1 odd. Choose the word with an if in one line.', start: 'for number in range(1, 7):\n    # choose the word in one line, then print\n    pass', hint: 'A number is even when number % 2 == 0. Write word = "even" if ... else "odd".',
    sol: 'for number in range(1, 7):\n    word = "even" if number % 2 == 0 else "odd"\n    print(number, word)',
    check: R`import re
L=[" ".join(x.split()) for x in out.strip().splitlines()]
want=["%d %s" % (i,"odd" if i%2 else "even") for i in range(1,7)]
assert len(L)==6, "Print six lines, one for each number from 1 to 6. You printed %d." % len(L)
for a,b in zip(L,want): assert a==b, "One line should be: %s. Yours is: %s." % (b,a)
code="\n".join(x.split("#")[0] for x in src.splitlines())
assert re.search(r"\S.*\bif\b.+\belse\b(?!\s*:)",code), "The output is right. Now choose the word with if and else in one line."` }
});

/* ---------- COLLECTIONS IN DEPTH ---------- */
{
  const box = (id, L, y, c = {}) => L.map((t, i) => n(id + i, t, 44 + i * 21, y, c[i] || '', 19));
  const nm = (k, c = {}) => [n('a', 'a', 12, 18, c.a || '', 10), ...(k > 1 ? [n('b', 'b', 12, 42, c.b || '', 10)] : []), ...(k > 2 ? [n('c', 'c', 12, 76, c.c || '', 10)] : [])];
  const A = h => ['x1', 18, 18, 33, 28, h ? 'hotline' : ''], B = h => ['x2', 18, 42, 33, 32, h ? 'hotline' : ''], C = h => ['x3', 18, 76, 33, 76, h ? 'hotline' : ''];
  add({
    name: 'Collections in depth', title: 'Copy, change and combine collections', need: 10,
    intro: 'You know lists, dictionaries, tuples and sets. This lesson shows the details that surprise many people. The most important one: a second name is not a second list.',
    code: 'a = ["tea", "rice"]\nb = a\nc = a.copy()\na[0] = "milk"\nprint(b)\nprint(c)\na.extend(["eggs"])\nprint(len(a + c))',
    steps: [
      s(1, 'One list, and its name is a.', [...nm(1, { a: 'hot' }), ...box('p', ['tea', 'rice'], 30)], '', [A()]),
      s(2, 'b = a does not make a new list. It only gives the same list a second name.', [...nm(2, { b: 'hot' }), ...box('p', ['tea', 'rice'], 30)], '', [A(), B(1)]),
      s(3, 'copy() really makes a second list, with the name c.', [...nm(3, { c: 'hot' }), ...box('p', ['tea', 'rice'], 30), ...box('q', ['tea', 'rice'], 76, { 0: 'hot', 1: 'hot' })], '', [A(), B(), C(1)]),
      s(4, 'Now we change the first item of a. We write the new value to its index.', [...nm(3, { a: 'hot' }), ...box('p', ['milk', 'rice'], 30, { 0: 'hot' }), ...box('q', ['tea', 'rice'], 76)], '', [A(1), B(), C()]),
      s(5, 'We print b, and it shows milk as well. It is the same list.', [...nm(3, { b: 'bad' }), ...box('p', ['milk', 'rice'], 30, { 0: 'bad' }), ...box('q', ['tea', 'rice'], 76)], "['milk', 'rice']", [A(), B(1), C()]),
      s(6, 'The copy in c is safe. It still has tea.', [...nm(3, { c: 'good' }), ...box('p', ['milk', 'rice'], 30), ...box('q', ['tea', 'rice'], 76, { 0: 'good' })], "['milk', 'rice']\n['tea', 'rice']", [A(), B(), C(1)]),
      s(7, 'extend() adds all the items of another list at the end.', [...nm(3), ...box('p', ['milk', 'rice', 'eggs'], 30, { 2: 'hot' }), ...box('q', ['tea', 'rice'], 76)], "['milk', 'rice']\n['tea', 'rice']", [A(1), B(), C()]),
      s(8, 'A plus sign joins two lists into a new one. 3 items and 2 items make 5.', [...nm(3, { a: 'good', c: 'good' }), ...box('p', ['milk', 'rice', 'eggs'], 30, { 0: 'good', 1: 'good', 2: 'good' }), ...box('q', ['tea', 'rice'], 76, { 0: 'good', 1: 'good' })], "['milk', 'rice']\n['tea', 'rice']\n5", [A(), B(), C()])
    ],
    notes: [
      ['Take something out of a dictionary', 'pop() removes a key and gives you its value. del only removes it. A dictionary has copy() too.', 'stock = {"pen": 12, "bag": 3, "glue": 7}\nsaved = stock.copy()\nprint(stock.pop("pen"))\ndel stock["bag"]\nprint(stock)\nprint(len(saved))'],
      ['A dictionary inside a dictionary', 'Use two pairs of square brackets: the first one finds the student, and the second one finds the subject. Be careful with copy() here. It copies only the outside, and the inner dictionaries are still shared. To copy everything, use deepcopy() from the copy module.', 'marks = {"Ana": {"math": 90, "art": 80},\n         "Ben": {"math": 70, "art": 95}}\nprint(marks["Ben"]["art"])\nfor name, subjects in marks.items():\n    print(name, subjects["math"])'],
      ['More with tuples', 'Tuples have indexes, loops and a plus sign, just like lists. count() and index() are their only two methods.', 'days = ("Mon", "Tue") + ("Mon",)\nprint(days[0])\nprint(days.count("Mon"), days.index("Tue"))\nfor day in days:\n    print(day)'],
      ['More with sets', 'remove() gives an error when the value is missing, but discard() does not. A frozenset is a set that cannot change.', 'team = {"Ana", "Ben"}\nteam.discard("Dan")\nteam.remove("Ben")\nteam.update(["Carla", "Ella"])\nfor name in sorted(team):\n    print(name)\nrules = frozenset(["no food", "no phones"])\nprint("no food" in rules)']
    ],
    mistake: ['nums = [1, 2, 2, 3]\nfor n in nums:\n    if n == 2:\n        nums.remove(n)\nprint(nums)', 'This prints [1, 2, 3], so one 2 is still there. When you remove an item, the rest moves up, and the loop skips one. Make a new list instead: nums = [n for n in nums if n != 2].'],
    teach: { open: 'Your mother calls you by your first name, and your teacher calls you by your last name. If you cut your hair, both of them see the new haircut. Two names, one person. It is the same with lists.',
      ask: { 4: 'We changed a. But we are going to print b. Will it show tea or milk?', 5: 'And what about c, the copy?' },
      close: 'The equals sign gives a second name, and copy makes a second list. And never remove items from a list while you are looping over it.' },
    learn: [['Python tutorial: data structures', PYDOC + 'tutorial/datastructures.html'], ['W3Schools: copy lists', W3 + 'python_lists_copy.asp'], ['W3Schools: nested dictionaries', W3 + 'python_dictionaries_nested.asp']],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'x = [1, 2]\ny = x\ny.append(3)\nprint(len(x))', a: '3', why: 'x and y are two names for one list, so the new item is visible through both.' },
      { t: 'out', q: 'What does this print?', code: 'menu = {"soup": {"price": 50}, "rice": {"price": 20}}\nprint(menu["rice"]["price"])', a: '20', why: 'The first brackets find rice, and the second ones find its price.' },
      { t: 'fill', q: 'Fill the blank to make a real second list, so this prints 2.', code: 'a = [5, 6]\nb = a.___()\na.append(7)\nprint(len(b))', a: ['copy'], exp: '2', why: 'copy() makes a separate list, so b does not get the 7.' },
      { t: 'mc', q: 'The set colors does not have "pink". Which line does NOT give an error?', o: ['colors.remove("pink")', 'colors.discard("pink")', 'colors["pink"]', 'colors.index("pink")'], a: 1, why: 'discard() removes the value if it is there, and does nothing otherwise.' }
    ],
    task: { q: 'The dictionary students has the marks of three students. Make a copy named active, and take Ben out of it. The dictionary students must keep all three. Then make a variable named total with the sum of the two marks of Ana, and print it.', start: 'students = {\n    "Ana": {"math": 90, "art": 80},\n    "Ben": {"math": 70, "art": 95},\n    "Carla": {"math": 85, "art": 60}}\n\n', hint: 'Use active = students.copy() and active.pop("Ben"). The marks of Ana are in students["Ana"]["math"] and students["Ana"]["art"].',
      sol: 'students = {\n    "Ana": {"math": 90, "art": 80},\n    "Ben": {"math": 70, "art": 95},\n    "Carla": {"math": 85, "art": 60}}\n\nactive = students.copy()\nactive.pop("Ben")\ntotal = students["Ana"]["math"] + students["Ana"]["art"]\nprint(total)',
      check: R`a=ns.get("active"); s=ns.get("students")
assert isinstance(a,dict), "Make a dictionary named active."
assert isinstance(s,dict) and "Ben" in s and len(s)==3, "Ben is gone from students too. Use students.copy(), because a second name is not a second dictionary."
assert "Ben" not in a, "Take Ben out of active."
assert set(a)=={"Ana","Carla"}, "active should have Ana and Carla. It has %s." % ", ".join(map(str,a))
assert ns.get("total")==170, "total should be 170, the sum of 90 and 80. Yours is %r." % (ns.get("total"),)
assert "170" in out, "Remember to print total."` }
  });
}

/* ---------- REGULAR EXPRESSIONS ---------- */
{
  const W = ['Call', '555-0142', 'or', '555-0199', 'today'], X = [9, 30, 48, 67, 89], tx = (c = {}, t = W) => t.map((w, i) => n('w' + i, w, X[i], 24, c[i] || '', [12, 22, 9, 22, 14][i]));
  const pat = (c = '') => [n('hp', 'pattern', 12, 52, 'lab'), n('p1', R`\d{3}`, 36, 52, c, 18), n('p2', '-', 52, 52, c, 8), n('p3', R`\d{4}`, 68, 52, c, 18)];
  add({
    name: 'Text patterns', title: 'Find patterns in text with re', need: 8,
    intro: 'Sometimes you do not know the exact text, but you do know how it looks: three digits, a dash, four digits. A regular expression describes such a pattern, and the re module finds every place that fits. Many people call it regex.',
    code: R`import re

text = "Call 555-0142 or 555-0199 today"
pattern = r"\d{3}-\d{4}"
first = re.search(pattern, text)
print(first.group())
print(len(re.findall(pattern, text)))
print(re.sub(r"\d{4}", "****", text))`,
    steps: [
      s(3, 'A text with two phone numbers. We want the computer to find them.', tx()),
      s(4, R`The pattern has three parts. \d means one digit, and {3} means three of them. Then comes a dash, and then four digits.`, [...tx(), ...pat('hot')]),
      s(5, 'search() goes from left to right and stops at the first place that fits.', [...tx({ 0: 'dim', 1: 'hot' }), ...pat()], '', [['l', 50, 44, 32, 33, 'hotline']]),
      s(6, 'group() gives you the text that was found.', [...tx({ 1: 'good' }), ...pat()], '555-0142'),
      s(7, 'findall() does not stop. It makes a list of everything that fits, and here that is 2.', [...tx({ 1: 'good', 3: 'good' }), ...pat()], '555-0142\n2', [['l', 50, 44, 32, 33, 'hotline'], ['m', 54, 44, 66, 33, 'hotline']]),
      s(8, 'sub() replaces what it finds. This pattern has only four digits, so the last part of each number becomes stars.', [...tx({ 1: 'hot', 3: 'hot' }, ['Call', '555-****', 'or', '555-****', 'today']), n('hp', 'pattern', 12, 52, 'lab'), n('p3', R`\d{4}`, 68, 52, 'hot', 18)], '555-0142\n2\nCall 555-**** or 555-**** today')
    ],
    notes: [
      ['The building blocks', R`\d is a digit, \w is a letter, digit or underscore, and \s is a space. A plus means one or more, and a question mark means it may be missing. Square brackets list the characters you allow, so [A-Z] is any capital letter. A star means zero or more.`, R`import re

print(re.findall(r"\d+", "7 cats, 12 dogs"))
print(re.findall(r"colou?r", "color and colour"))
print(re.findall(r"[aeiou]", "python is fun"))`],
      ['Check a whole form field', 'fullmatch() fits only when the complete text follows the pattern. Use it to check what somebody typed.', R`import re

for code in ["AB-12", "AB-123", "my AB-12"]:
    if re.fullmatch(r"[A-Z]{2}-\d{2}", code):
        print(code, "is fine")
    else:
        print(code, "is wrong")`],
      ['Always write r before the quotes', 'It tells Python to leave the backslashes alone. And for simple jobs you do not need patterns: replace(), split() and in are easier to read.', R`import re

print(re.split(r"[,;]\s*", "red, green;blue"))
print("red" in "red, green;blue")`]
    ],
    mistake: [R`import re
found = re.search(r"\d+", "no numbers here")
print(found.group())`, 'Nothing fits, so search() gives back None, and None has no group. Python stops with an AttributeError. First ask: if found:'],
    teach: { open: 'You see a piece of paper with three digits, a dash and four digits. You know at once that it is a phone number, although you have never seen that number before. You recognized the pattern. Now we teach that to Python.',
      ask: { 2: 'The pattern wants three digits, a dash and four digits. Which word in the text will fit first?', 4: 'And how many places fit in the whole text?' },
      close: 'Describe how the text looks, then search for the first one, find all of them, or replace them. And always check whether something was found at all.' },
    learn: [['Python: regular expressions, how to', PYDOC + 'howto/regex.html'], ['W3Schools: RegEx', W3 + 'python_regex.asp']],
    qs: [
      { t: 'out', q: 'What does this print?', code: R`import re
print(re.findall(r"\d+", "3 pens and 25 books"))`, a: "['3', '25']", alt: ['["3", "25"]'], why: 'The plus takes all digits that stand together. findall() gives a list of texts.' },
      { t: 'mc', q: 'Which pattern fits a room number such as B-204?', o: [R`[A-Z]-\d{3}`, R`\d-[A-Z]{3}`, R`[A-Z]{3}-\d`, R`\d{3}-[A-Z]`], a: 0, why: 'One capital letter, a dash, and then three digits.' },
      { t: 'mc', q: 'What does re.search() give back when nothing fits?', o: ['An empty text', 'None', '0', 'An error'], a: 1, why: 'That is why you check the result with if before you use group().' },
      { t: 'fill', q: 'Fill the blank to replace every digit with a star, so this prints Room ***.', code: R`import re
print(re.___(r"\d", "*", "Room 204"))`, a: ['sub'], exp: 'Room ***', why: 'sub() replaces each part that fits the pattern.' }
    ],
    task: { q: 'A school writes its course codes with two capital letters, a dash and three digits, such as IT-101. Write a function find_codes(text) that returns a list of all the codes in a text.', start: 'import re\n\ndef find_codes(text):\n    # your code here\n    pass\n\nprint(find_codes("Take IT-101 first, then CS-205."))', hint: R`[A-Z]{2} means two capital letters, and \d{3} means three digits. Use re.findall().`,
      sol: R`import re

def find_codes(text):
    return re.findall(r"[A-Z]{2}-\d{3}", text)

print(find_codes("Take IT-101 first, then CS-205."))`,
      check: R`f=ns.get("find_codes")
assert callable(f), "Define a function named find_codes."
def t(x,w):
    r=f(x); assert r is not None, "find_codes should give back a list. Did you forget return?"
    assert list(r)==w, "For the text %r the answer should be %s, but it is %s." % (x,w,r)
t("Take IT-101 first, then CS-205.",["IT-101","CS-205"])
t("MA-300",["MA-300"])
t("Room 101 is free.",[])
t("The code it-101 is written wrong, and so is A-12.",[])
t("IT-10 is too short.",[])
t("",[])` }
  });
}

/* ---------- RECURSION ---------- */
{
  const Y = [18, 40, 62, 84], N = [4, 3, 2, 1], st = (k, c = {}, v = {}) => N.slice(0, k).flatMap((m, i) => [n('f' + i, `factorial(${m})`, 30, Y[i], c[i] || '', 36), ...(v[i] ? [n('r' + i, v[i], 76, Y[i], c[i] === 'good' ? 'good' : '', 32)] : [])]);
  const dn = k => N.slice(1, k).map((_, i) => ['d' + i, 30, Y[i] + 7, 30, Y[i + 1] - 7, i === k - 2 ? 'hotline' : '']), w = i => `${N[i]} * ?`;
  add({
    name: 'Recursion', title: 'A function that calls itself', need: 8,
    intro: 'A function can call other functions, and it can also call itself. Each call works on a smaller piece of the problem, until the piece is so small that the answer is easy. This is called recursion.',
    code: 'def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))',
    steps: [
      s(6, 'We want 4 times 3 times 2 times 1. This is called the factorial of 4.', st(1, { 0: 'hot' })),
      s(4, 'The function says: 4 times the factorial of 3. So it needs another answer first, and it waits.', st(2, { 1: 'hot' }, { 0: w(0) }), '', dn(2)),
      s(4, 'The factorial of 3 needs the factorial of 2. Another call, and another one waits.', st(3, { 2: 'hot' }, { 0: w(0), 1: w(1) }), '', dn(3)),
      s([2, 3], 'At last n is 1. This is the easy case, and the answer comes back at once.', st(4, { 3: 'good' }, { 0: w(0), 1: w(1), 2: w(2), 3: '1' }), '', dn(4)),
      s(4, 'Now the waiting calls can finish, from the bottom to the top. 2 times 1 is 2.', st(3, { 2: 'good' }, { 0: w(0), 1: w(1), 2: '2 * 1 = 2' })),
      s(4, '3 times 2 is 6.', st(2, { 1: 'good' }, { 0: w(0), 1: '3 * 2 = 6' })),
      s([4, 6], 'And 4 times 6 is 24. The first call is ready, and the answer is printed.', st(1, { 0: 'good' }, { 0: '4 * 6 = 24' }), '24')
    ],
    notes: [
      ['Two parts, always', 'You need an easy case that stops, and a step that makes the problem smaller. Write the easy case first.', 'def countdown(n):\n    if n == 0:        # the easy case\n        print("Go!")\n        return\n    print(n)\n    countdown(n - 1)  # a smaller problem\n\ncountdown(3)'],
      ['Good for things inside things', 'Folders in folders and lists in lists have no fixed depth. A loop alone cannot handle that easily, but recursion can.', 'def add_all(items):\n    total = 0\n    for item in items:\n        if isinstance(item, list):\n            total += add_all(item)\n        else:\n            total += item\n    return total\n\nprint(add_all([1, [2, 3], [4, [5]]]))'],
      ['A loop is often better', 'Every call that waits needs memory, so Python normally stops at about a thousand calls. For simple counting, a loop is shorter and faster.', 'result = 1\nfor n in range(1, 5):\n    result *= n\nprint(result)']
    ],
    mistake: ['def factorial(n):\n    return n * factorial(n - 1)\n\nfactorial(4)', 'There is no easy case, so the calls never stop: 1, 0, minus 1, and so on. Python ends the program with a RecursionError.'],
    teach: { open: 'You are standing in a long queue, and you want to know your number. You ask the person in front of you: what is your number? They do not know either, so they ask the next one. The first person says: I am number one. And then the answers come back, one by one.',
      ask: { 3: 'The next call is factorial of 1. Look at line 2. What will happen now?', 6: 'The factorial of 3 is 6. So what is the factorial of 4?' },
      close: 'First write the easy case that stops. Then let the function call itself with something smaller. And if a loop is easier to read, use the loop.' },
    learn: [['Python: the recursion limit', PYDOC + 'library/sys.html#sys.setrecursionlimit'], ['W3Schools: recursion', W3 + 'python_recursion.asp']],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\n\nprint(total(3))', a: '6', why: '3 plus 2 plus 1 plus 0 is 6.' },
      { t: 'mc', q: 'What happens when a recursive function has no easy case that stops it?', o: ['It returns 0', 'Python stops it with a RecursionError', 'It runs exactly once', 'It returns None'], a: 1, why: 'The calls go on until Python reaches its limit.' },
      { t: 'order', q: 'Build a program that prints 2, 1 and Go!, each on its own line.', lines: ['def count(n):', '    if n == 0:', '        print("Go!")', '    else:', '        print(n)', '        count(n - 1)', 'count(2)'], exp: '2\n1\nGo!', why: 'The easy case is n == 0. Otherwise it prints n and then calls itself with a smaller number.' },
      { t: 'fill', q: 'Fill the blank so the problem becomes smaller, and this prints 8.', code: 'def power(n):\n    if n == 0:\n        return 1\n    return 2 * power(___)\n\nprint(power(3))', a: ['n - 1', 'n-1', 'n -1', 'n- 1'], exp: '8', why: 'Each call uses n - 1, so it reaches 0 after three steps.' }
    ],
    task: { q: 'Write a function digit_sum(n) that adds the digits of a whole number, so 493 gives 16. Use recursion, no loop. The easy case: a number below 10 is its own answer.', start: 'def digit_sum(n):\n    # your code here\n    pass\n\nprint(digit_sum(493))', hint: 'n % 10 is the last digit, and n // 10 is the number without its last digit.',
      sol: 'def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)\n\nprint(digit_sum(493))',
      check: R`f=ns.get("digit_sum")
assert callable(f), "Define a function named digit_sum."
for a,b in [(493,16),(7,7),(0,0),(10,1),(99999,45)]:
    try: r=f(a)
    except RecursionError: raise AssertionError("digit_sum(%d) never stops. Return n when it is below 10." % a)
    assert r==b, "digit_sum(%d) should be %d, but it is %r." % (a,b,r)
calls=[]
def spy(n,*a): calls.append(n); return f(n,*a)
ns["digit_sum"]=spy; f(493); ns["digit_sum"]=f
import re
assert calls and not re.search(r"\b(for|while)\b","\n".join(x.split("#")[0] for x in src.splitlines())), "The answers are right. Now let digit_sum call itself, without a loop."` }
  });
}

/* ---------- GENERATORS AND DECORATORS ---------- */
{
  const gen = (v, c = '') => [n('zg', 'countdown (waiting)', 27, 50, 'zone', 46, 84), n('gv', v, 27, 46, c, 22)], got = (L, h) => [n('hg', 'values you got', 76, 14, 'lab'), ...L.map((t, i) => n('o' + i, t, 76, 32 + i * 22, i === h ? 'hot' : '', 20))], ar = y => [['l', 40, 46, 64, y, 'hotline']];
  add({
    name: 'Generators', title: 'Generators hand out one value at a time', need: 9,
    intro: 'A normal function returns once and forgets everything. A generator uses yield instead: it hands out one value, takes a break, and goes on later from the same place. This saves memory when there are many values.',
    code: 'def countdown(n):\n    while n > 0:\n        yield n\n        n = n - 1\n\nnumbers = countdown(3)\nprint(next(numbers))\nprint(next(numbers))\nprint(list(numbers))',
    steps: [
      s(6, 'We call countdown, but nothing inside runs yet. We only get a generator that is ready to start.', gen('n = 3')),
      s([7, 3], 'next() asks for a value. The function runs until yield and hands out 3.', [...gen('n = 3', 'hot'), ...got(['3'], 0)], '3', ar(32)),
      s(3, 'Now it takes a break, exactly at this line. It remembers that n is 3.', [...gen('n = 3', 'good'), ...got(['3'])], '3'),
      s([8, 4, 3], 'The next call wakes it up. It goes on with line 4, so n becomes 2, and it hands out 2.', [...gen('n = 2', 'hot'), ...got(['3', '2'], 1)], '3\n2', ar(54)),
      s(9, 'list() takes everything that is left. That is only the 1, because 3 and 2 are already gone.', [...gen('n = 1', 'hot'), ...got(['3', '2', '[1]'], 2)], '3\n2\n[1]', ar(74)),
      s(2, 'Now n is 0, so the loop stops and the generator is finished. It cannot be used again.', [n('zg', 'countdown (finished)', 27, 50, 'zone', 46, 84), n('gv', 'n = 0', 27, 46, 'dim', 22), ...got(['3', '2', '[1]'])], '3\n2\n[1]')
    ],
    notes: [
      ['Iterators are behind every loop', 'A for loop uses iter() to start and next() to get each value. When nothing is left, Python gives a StopIteration, and the loop ends.', 'letters = iter(["a", "b"])\nprint(next(letters))\nprint(next(letters))\ntry:\n    next(letters)\nexcept StopIteration:\n    print("Nothing left")'],
      ['Short form with round brackets', 'It looks like a list comprehension, but it never stores the whole list. Here a million numbers need almost no memory.', 'total = sum(n * n for n in range(1_000_000))\nprint(total)'],
      ['Decorators wrap a function', 'A decorator takes a function and gives back a new one with something extra. You put it above the function with an at sign. Flask uses this for its routes.', 'def loud(func):\n    def wrapper(name):\n        return func(name).upper() + "!"\n    return wrapper\n\n@loud\ndef greet(name):\n    return "hello " + name\n\nprint(greet("Ana"))']
    ],
    mistake: ['squares = (n * n for n in [1, 2, 3])\nprint(list(squares))\nprint(list(squares))', 'The second list is empty. A generator can be used only once. Make a new one, or store the values in a list if you need them again.'],
    teach: { open: 'A baker can bake a thousand loaves at six in the morning and fill the whole shop. Or she can bake one loaf each time a customer comes in. The second baker needs a much smaller shop. A generator is that second baker.',
      ask: { 3: 'The function took a break with n at 3. We ask for another value. Which number will come out?', 4: 'Now we ask for a list of everything. Will 3 and 2 be in it?' },
      close: 'Yield hands out a value and takes a break. Next asks for one more. And when a generator is empty, it stays empty.' },
    learn: [['Python tutorial: iterators and generators', PYDOC + 'tutorial/classes.html#iterators'], ['W3Schools: generators', W3 + 'python_generators.asp'], ['W3Schools: decorators', W3 + 'python_decorators.asp']],
    qs: [
      { t: 'out', q: 'What does this print?', code: 'def give():\n    yield 5\n    yield 8\n\ng = give()\nnext(g)\nprint(next(g))', a: '8', why: 'The first next() takes the 5. The second one continues after it and gets the 8.' },
      { t: 'mc', q: 'What is the main reason to use a generator for ten million values?', o: ['It sorts the values', 'It does not keep all values in memory at once', 'It makes the numbers smaller', 'It can be used many times'], a: 1, why: 'Only one value exists at a time. A list would store all ten million.' },
      { t: 'fill', q: 'Fill the blank to hand out the values one by one, so this prints [0, 2, 4].', code: 'def doubles():\n    for i in range(3):\n        ___ i * 2\n\nprint(list(doubles()))', a: ['yield'], exp: '[0, 2, 4]', why: 'yield hands out a value in every round. With return, the function would stop in the first round.' },
      { t: 'out', q: 'What does this print?', code: 'def twice(func):\n    def wrapper(x):\n        return func(func(x))\n    return wrapper\n\n@twice\ndef add_three(x):\n    return x + 3\n\nprint(add_three(10))', a: '16', why: 'The decorator runs the function two times: 10 becomes 13, and 13 becomes 16.' }
    ],
    task: { q: 'Write a generator evens(limit) that hands out the even numbers from 2 up to and including limit. So evens(8) gives 2, 4, 6 and 8. Use yield, and do not build a list.', start: 'def evens(limit):\n    # your code here\n    pass\n\nprint(list(evens(8)))', hint: 'Loop with range(2, limit + 1, 2), and yield each number.',
      sol: 'def evens(limit):\n    for n in range(2, limit + 1, 2):\n        yield n\n\nprint(list(evens(8)))',
      check: R`import ast, types
f=ns.get("evens")
assert callable(f), "Define a function named evens."
for d in ast.walk(ast.parse(src)):
    if isinstance(d,ast.FunctionDef) and d.name=="evens": assert not any(isinstance(x,(ast.List,ast.ListComp)) or isinstance(x,ast.Call) and getattr(x.func,"id","")=="list" for x in ast.walk(d)), "Do not build a list in evens. Hand out each number at once, with yield."
g=f(8)
assert isinstance(g,types.GeneratorType), "evens should be a generator. Hand out each number with yield."
for a,w in [(8,[2,4,6,8]),(7,[2,4,6]),(1,[]),(2,[2])]:
    r=list(f(a)); assert r==w, "evens(%d) should give %s, but it gives %s." % (a,w,r)` }
  });
}

/* ---------- SMARTER CLASSES ---------- */
{
  const m = (id, v, x, y, c = '') => n(id, v, x, y, c, 28), ab = (a = '', b = '') => [m('a', 'a: 50', 20, 24, a), m('b', 'b: 30', 20, 56, b)];
  const fn = (t, c = 'hot') => n('fn', t, 56, 40, c, 26);
  add({
    name: 'Smarter classes', title: 'Teach your objects new tricks', need: 13,
    intro: 'Why can you add two numbers or two texts with a plus sign? Because their classes say how. With special methods, which have two underscores on each side, your own objects can do the same.',
    code: 'class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __add__(self, other):\n        return Money(self.amount + other.amount)\n\n    def __eq__(self, other):\n        return self.amount == other.amount\n\na = Money(50)\nb = Money(30)\nc = a + b\nprint(c.amount)\nprint(a == b)',
    steps: [
      s([11, 12], 'Two objects of the class Money. One has 50, and the other has 30.', ab('hot', 'hot')),
      s(13, 'Now a plus b. Python sees the plus sign and looks for a method named add, with two underscores on each side.', [...ab(), fn('__add__')], '', [['l1', 35, 24, 42, 36, 'hotline'], ['l2', 35, 56, 42, 44, 'hotline']]),
      s([5, 6], 'In this method, self is the left object and other is the right one. 50 plus 30 is 80.', [...ab('hot', 'hot'), fn('50 + 30')], '', [['l1', 35, 24, 42, 36, 'hotline'], ['l2', 35, 56, 42, 44, 'hotline']]),
      s(6, 'The answer goes into a new Money object. So money plus money gives money again.', [...ab(), fn('50 + 30', ''), m('c', 'c: 80', 84, 40, 'good')], '', [['l3', 69, 40, 70, 40, 'hotline']]),
      s(14, 'We print the amount of the new object.', [...ab(), m('c', 'c: 80', 84, 40, 'good')], '80'),
      s([15, 8, 9], 'Two equals signs use the method eq. It compares 50 with 30, and they are not equal.', [...ab('bad', 'bad'), fn('__eq__'), m('c', 'c: 80', 84, 40)], '80\nFalse', [['l1', 35, 24, 42, 36, 'hotline'], ['l2', 35, 56, 42, 44, 'hotline']])
    ],
    notes: [
      ['More special methods', '__len__ answers len(), __contains__ answers in, __repr__ is the text that programmers see, and __call__ lets you use the object like a function.', 'class Playlist:\n    def __init__(self, songs):\n        self.songs = songs\n    def __len__(self):\n        return len(self.songs)\n    def __contains__(self, song):\n        return song in self.songs\n    def __repr__(self):\n        return f"Playlist({self.songs})"\n    def __call__(self, number):\n        return f"Playing {self.songs[number]}"\n\np = Playlist(["Bahay Kubo", "Leron"])\nprint(len(p), "Leron" in p)\nprint(p)\nprint(p(0))'],
      ['Sort your own objects', '__lt__ answers the question: is this one less than the other one? sorted() needs only that.', 'class Player:\n    def __init__(self, name, points):\n        self.name = name\n        self.points = points\n    def __lt__(self, other):\n        return self.points < other.points\n\nteam = [Player("Ana", 9), Player("Ben", 4)]\nprint(sorted(team)[0].name)'],
      ['Same name, different work', 'Different classes can have a method with the same name. The loop does not care which animal it gets. This is called polymorphism.', 'class Cat:\n    def speak(self):\n        return "Meow"\n\nclass Cow:\n    def speak(self):\n        return "Moo"\n\nfor animal in [Cat(), Cow()]:\n    print(animal.speak())'],
      ['Keep the inside private', 'An underscore in front of a name means: please do not touch this from outside. Others use the methods, and the methods stop wrong values. Python does not lock the door, so everybody must keep to this agreement. This is called encapsulation.', 'class Oven:\n    def __init__(self):\n        self._heat = 0\n    def set_heat(self, value):\n        if 0 <= value <= 250:\n            self._heat = value\n    def get_heat(self):\n        return self._heat\n\noven = Oven()\noven.set_heat(180)\noven.set_heat(9999)\nprint(oven.get_heat())']
    ],
    mistake: ['class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __add__(self, other):\n        return self.amount + other.amount\n\nc = Money(50) + Money(30)\nprint(c.amount)', 'This add gives back a plain number, and a number has no amount, so you get an AttributeError. Return Money(...) to get a Money object.'],
    teach: { open: 'If I say: put these two glasses of water together, you know what to do. But if I say: put these two cars together, you would ask me what I mean. Python has the same question when it sees a plus sign between your objects. So we have to explain it.',
      ask: { 2: 'Which object is self, and which one is other? Look at the order of a plus b.', 5: 'a has 50, and b has 30. What will the last line print?' },
      close: 'Python turns signs such as plus and equals into method calls. Write that method, and your objects behave like the built-in ones.' },
    learn: [['Python: special method names', PYDOC + 'reference/datamodel.html#special-method-names'], ['W3Schools: magic methods', W3 + 'python_magic_methods.asp'], ['W3Schools: polymorphism', W3 + 'python_polymorphism.asp']],
    qs: [
      { t: 'mc', q: 'Your class has a list of pages, and you want len(book) to work. Which method do you write?', o: ['__len__', '__size__', 'len', '__count__'], a: 0, why: 'len(book) calls book.__len__().' },
      { t: 'out', q: 'What does this print?', code: 'class Dog:\n    def speak(self):\n        return "Woof"\n\nclass Duck:\n    def speak(self):\n        return "Quack"\n\nprint(Duck().speak())', a: 'Quack', why: 'Python uses the method of the class that the object belongs to.' },
      { t: 'fill', q: 'Fill the blank so that the plus sign works, and this prints 7.', code: 'class Points:\n    def __init__(self, n):\n        self.n = n\n    def ___(self, other):\n        return Points(self.n + other.n)\n\nprint((Points(3) + Points(4)).n)', a: ['__add__'], exp: '7', why: 'a + b calls a.__add__(b).' },
      { t: 'mc', q: 'An attribute is named _balance, with an underscore in front. What does that tell you?', o: ['Python locks it with a password', 'Other code should not change it directly', 'It is always zero', 'It belongs to all objects together'], a: 1, why: 'It is an agreement between programmers. Use the methods of the class instead.' }
    ],
    task: { q: 'Write a class Team that gets a list of names, and stores it in members. len(team) gives the number of members. "Ana" in team tells you whether she is a member. And team1 + team2 makes a new Team with the members of both, while the old teams stay the same.', start: 'class Team:\n    def __init__(self, members):\n        self.members = members\n\n    # your special methods here\n\n\nred = Team(["Ana", "Ben"])\nblue = Team(["Carla"])\nall_players = red + blue\nprint(len(all_players))\nprint("Ana" in all_players)', hint: 'You need __len__, __contains__ and __add__. In __add__, return Team(self.members + other.members).',
      sol: 'class Team:\n    def __init__(self, members):\n        self.members = members\n\n    def __len__(self):\n        return len(self.members)\n\n    def __contains__(self, name):\n        return name in self.members\n\n    def __add__(self, other):\n        return Team(self.members + other.members)\n\n\nred = Team(["Ana", "Ben"])\nblue = Team(["Carla"])\nall_players = red + blue\nprint(len(all_players))\nprint("Ana" in all_players)',
      check: R`T=ns.get("Team")
assert isinstance(T,type), "Define a class named Team."
for m in ("__len__","__contains__","__add__"): assert m in vars(T), "Team still needs the method %s." % m
a=T(["X","Y"]); b=T(["Z"])
assert len(a)==2 and len(b)==1, "len(team) should be the number of members."
assert "X" in a and "Q" not in a, "The word in should be True for members only."
c=a+b
assert isinstance(c,T), "team1 + team2 should give a new Team, not a %s." % type(c).__name__
assert list(c.members)==["X","Y","Z"], "The new team should have X, Y and Z. It has %s." % list(c.members)
assert list(a.members)==["X","Y"] and list(b.members)==["Z"], "The old teams changed. Use the plus sign on the lists, which makes a new list."` }
  });
}
}
