// Guided projects (#/project/calculator/1). Each one is a single program that grows step by step.
// after: the lesson to finish first. demo: the animation on step 1. steps[].sol: the whole program so far. pc: a complete version for the learner's computer.
const PROJECTS = [];
const R = String.raw;

/* ---------- CALCULATOR ---------- */
{
  const box = (id, t, x, c = '') => n(id, t, x, 46, c, 18), txt = (c = '') => n('t', '"12 + 5"', 50, 16, c, 34);
  const s1 = R`def calculate(a, sign, b):
    if sign == "+":
        return a + b
    elif sign == "-":
        return a - b

print(calculate(12, "+", 5))
print(calculate(12, "-", 5))
`, s2 = R`def calculate(a, sign, b):
    if sign == "+":
        return a + b
    elif sign == "-":
        return a - b
    elif sign == "*":
        return a * b
    elif sign == "/":
        if b == 0:
            return "Cannot divide by zero"
        return a / b
    else:
        return "Unknown sign"

print(calculate(6, "*", 7))
print(calculate(9, "/", 2))
print(calculate(9, "/", 0))
`, s3 = s2.split('\nprint(')[0] + R`
def solve(text):
    a, sign, b = text.split()
    return calculate(float(a), sign, float(b))

print(solve("12 + 5"))
print(solve("9 / 0"))
`, s4 = s3.split('\nprint(')[0] + R`
sums = ["12 + 5", "7 * 8", "9 / 2", "9 / 0"]
history = []
for text in sums:
    line = f"{text} = {solve(text)}"
    history.append(line)
    print(line)
print("Sums done:", len(history))
`;
  PROJECTS.push({
    id: 'calculator', name: 'Simple calculator', after: 8,
    intro: 'Build a calculator that adds, subtracts, multiplies and divides. At the end you get a version with real buttons for your computer.',
    open: 'Let us build your first real program: a calculator. We will not write it all at once. Good programmers build one small piece, test it, and then add the next piece.',
    demo: { code: 'text = "12 + 5"\na, sign, b = text.split()\na = float(a)\nb = float(b)\nif sign == "+":\n    answer = a + b\nprint(answer)', steps: [
      s(1, 'The sum arrives as text. Python cannot add text like this yet.', [txt('hot')]),
      s(2, 'split() cuts the text at the spaces, so we get three pieces.', [txt(), box('a', '"12"', 20, 'hot'), box('g', '"+"', 50, 'hot'), box('b', '"5"', 80, 'hot')]),
      s([3, 4], 'float() turns the two number pieces into real numbers.', [txt(), box('a', '12.0', 20, 'good'), box('g', '"+"', 50), box('b', '5.0', 80, 'good')]),
      s(5, 'The sign tells the program which calculation to do. This one is a plus.', [txt(), box('a', '12.0', 20), box('g', '"+"', 50, 'hot'), box('b', '5.0', 80)]),
      s(6, 'So Python adds the two numbers.', [txt(), box('a', '12.0', 20), box('g', '"+"', 50), box('b', '5.0', 80), n('r', '17.0', 50, 80, 'hot', 24)], '', [['l1', 20, 54, 45, 73], ['l2', 80, 54, 55, 73]]),
      s(7, 'And the answer goes to the screen. Your calculator will work in the same way.', [txt(), box('a', '12.0', 20), box('g', '"+"', 50), box('b', '5.0', 80), n('r', '17.0', 50, 80, 'good', 24)], '17.0', [['l1', 20, 54, 45, 73], ['l2', 80, 54, 55, 73]])
    ] },
    start: '# Simple calculator\ndef calculate(a, sign, b):\n    # your code here\n    pass\n\nprint(calculate(12, "+", 5))\nprint(calculate(12, "-", 5))\n',
    steps: [
      { t: 'Add and subtract', text: 'The heart of a calculator is one function. It takes a number, a sign and another number, and returns the answer.', do: 'Finish the function calculate. If the sign is a plus, return a plus b. If it is a minus, return a minus b.', hint: 'Use if sign == "+": and then return a + b. Use elif for the minus sign. Remove the word pass.', sol: s1,
        check: R`assert callable(ns.get("calculate")), "Keep a function called calculate."
c=ns["calculate"]
assert c(12,"+",5)==17, "12 + 5 should give 17, but calculate returned %r. Use return, not print." % (c(12,"+",5),)
assert c(12,"-",5)==7, "12 - 5 should give 7, but calculate returned %r." % (c(12,"-",5),)` },
      { t: 'Multiply and divide safely', text: 'Nobody can divide by zero, and Python stops with an error if you try. A good program notices the problem first and gives a friendly message.', do: 'Add * and / to calculate. When b is 0 in a division, return the text Cannot divide by zero. For any other sign, return the text Unknown sign.', hint: 'Inside elif sign == "/": first write if b == 0: with its own return. After that, return a / b. Finish with else.', sol: s2,
        check: R`c=ns.get("calculate"); assert callable(c), "Keep a function called calculate."
assert c(12,"+",5)==17 and c(12,"-",5)==7, "Plus and minus should still work."
assert c(6,"*",7)==42, "6 * 7 should give 42, but calculate returned %r." % (c(6,"*",7),)
assert c(9,"/",2)==4.5, "9 / 2 should give 4.5, but calculate returned %r." % (c(9,"/",2),)
try: z=c(9,"/",0)
except ZeroDivisionError: raise AssertionError("9 / 0 still stops the program. Check whether b is 0 before you divide.")
assert str(z).strip().lower().rstrip(".")=="cannot divide by zero", "9 / 0 should return: Cannot divide by zero. It returned %r." % (z,)
assert str(c(1,"?",2)).strip().lower().rstrip(".")=="unknown sign", "A sign such as ? should return: Unknown sign. It returned %r." % (c(1,"?",2),)` },
      { t: 'Read a sum from text', text: 'People type a sum as one piece of text. The method split cuts text at its spaces, and float turns text into a number.', code: 'a, sign, b = "12 + 5".split()\nprint(a)\nprint(float(a))', do: 'Write a function solve(text). It splits the text into three pieces, turns the two numbers into floats, and returns the result of calculate.', hint: 'The first line inside solve is a, sign, b = text.split(). The second line returns calculate(float(a), sign, float(b)).', sol: s3,
        check: R`f=ns.get("solve"); assert callable(f), "Make a function called solve."
for t,want in [("12 + 5",17),("7 * 8",56),("2.5 - 1",1.5)]:
    got=f(t); assert got==want, "solve(%r) should return %r, but it returned %r." % (t,want,got)
assert "zero" in str(f("9 / 0")).lower(), "solve should use calculate, so 9 / 0 gives the friendly message."` },
      { t: 'Keep a history', text: 'A useful calculator remembers what you did. We can work through a list of sums, print each answer, and save every line in a second list.', do: 'Make a list called sums with at least three sums as text. Loop over it. For each one, make a line such as 12 + 5 = 17.0, print it, and append it to a list called history.', hint: 'Start with history = []. In the loop, line = f"{text} = {solve(text)}" makes the line. Then print it and append it.', sol: s4,
        check: R`S=ns.get("sums"); H=ns.get("history")
assert isinstance(S,list) and len(S)>=3, "Make a list called sums with at least three sums."
assert isinstance(H,list), "Make a list called history."
assert len(H)==len(S), "history should have one line for each sum. It has %d lines for %d sums." % (len(H),len(S))
for t,h in zip(S,H):
    want="%s = %s" % (t,ns["solve"](t)); assert str(h).strip()==want, "This line in history should be: %s" % want
    assert want in out, "Remember to print this line: %s" % want` }
    ],
    pc: { file: 'calculator_app.py', q: 'The same calculator in its own window, with buttons. You can also type on the keyboard.', after: 'A calculator window opens. Close the window to stop the program.', ideas: 'Add a percent button, or a list on the side that shows the history.', code: R`# A calculator with buttons. It uses only what comes with Python.
import tkinter as tk


def calculate(a, sign, b):
    if sign == "+":
        return a + b
    if sign == "-":
        return a - b
    if sign == "*":
        return a * b
    if b == 0:
        return None  # nobody can divide by zero
    return a / b


class Calculator:
    def __init__(self, window):
        window.title("Calculator")
        self.first = None    # the number before the sign
        self.sign = None
        self.fresh = True    # True means the next digit starts a new number
        self.screen = tk.StringVar(value="0")
        tk.Label(window, textvariable=self.screen, font=("Consolas", 24), anchor="e", width=18).grid(row=0, column=0, columnspan=4, padx=8, pady=8)
        rows = ["789/", "456*", "123-", "0.=+"]
        for r, row in enumerate(rows, start=1):
            for c, key in enumerate(row):
                tk.Button(window, text=key, font=("Segoe UI", 16), width=4, command=lambda k=key: self.press(k)).grid(row=r, column=c, padx=3, pady=3)
        tk.Button(window, text="Clear", font=("Segoe UI", 14), command=lambda: self.press("C")).grid(row=5, column=0, columnspan=4, sticky="we", padx=3, pady=3)
        window.bind("<Key>", self.typed)

    def typed(self, event):
        key = {"Return": "=", "KP_Enter": "=", "Escape": "C"}.get(event.keysym, event.char)
        if key and key in "0123456789.+-*/=C":
            self.press(key)

    def press(self, key):
        if key == "C":
            self.first = self.sign = None
            self.fresh = True
            self.screen.set("0")
        elif key in "0123456789.":
            self.digit(key)
        elif key == "=":
            self.equals()
        else:
            if self.sign and not self.fresh:
                self.equals()
            if self.screen.get()[0] != "C":  # not after an error message
                self.first = float(self.screen.get())
                self.sign = key
                self.fresh = True

    def digit(self, key):
        now = "0" if self.fresh else self.screen.get()
        if key == "." and "." in now:
            return
        if len(now) >= 12:
            return
        self.screen.set(key if now == "0" and key != "." else now + key)
        self.fresh = False

    def equals(self):
        if not self.sign:
            return
        answer = calculate(self.first, self.sign, float(self.screen.get()))
        self.screen.set("Cannot do /0" if answer is None else f"{answer:.12g}")
        self.first = self.sign = None
        self.fresh = True


if __name__ == "__main__":
    window = tk.Tk()
    Calculator(window)
    window.mainloop()
` }
  });
}

/* ---------- CALENDAR ---------- */
{
  const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], X = i => 8 + i * 14, head = D.map((d, i) => n('h' + i, d, X(i), 16, 'lab'));
  const cell = (i, hot) => n('c' + i, i < 2 ? '' : i - 1, X(i % 7), i < 7 ? 42 : 68, i < 2 ? 'dim' : hot ? 'hot' : '', 12, 17), upto = (k, from = 99) => Array.from({ length: k }, (_, i) => cell(i, i >= from));
  const r1 = "['', '', 1, 2, 3, 4, 5]";
  const s1 = R`import calendar

def month_info(year, month):
    first, days = calendar.monthrange(year, month)
    return first, days

print(month_info(2027, 1))
`, s2 = s1.split('\nprint(')[0] + R`
def month_cells(year, month):
    first, days = month_info(year, month)
    cells = [""] * first
    for day in range(1, days + 1):
        cells.append(day)
    return cells

print(month_cells(2027, 1))
`, s3 = s2.split('\nprint(')[0] + R`
def show_month(year, month):
    print(calendar.month_name[month], year)
    print("Mon Tue Wed Thu Fri Sat Sun")
    cells = month_cells(year, month)
    for start in range(0, len(cells), 7):
        week = cells[start:start + 7]
        print(" ".join(f"{day:>3}" for day in week))

show_month(2027, 1)
`, s4 = s2.split('\nprint(')[0] + R`
def show_month(year, month, events):
    print(calendar.month_name[month], year)
    print("Mon Tue Wed Thu Fri Sat Sun")
    cells = month_cells(year, month)
    for start in range(0, len(cells), 7):
        week = []
        for day in cells[start:start + 7]:
            if day in events:
                week.append(f"*{day}")
            else:
                week.append(day)
        print(" ".join(f"{day:>3}" for day in week))
    for day in sorted(events):
        print(day, events[day])

events = {14: "Science quiz", 29: "Project due"}
show_month(2027, 1, events)
`;
  PROJECTS.push({
    id: 'calendar', name: 'Calendar', after: 8,
    intro: 'Build a calendar that can draw any month and mark your important days. At the end you get a window where you click a day to add a note.',
    open: 'A calendar looks simple, but how does a program know where to put day 1? That is the little puzzle in this project, and a list solves it nicely.',
    demo: { code: 'cells = [""] * 2\nfor day in range(1, 13):\n    cells.append(day)\nfor start in range(0, 14, 7):\n    print(cells[start:start + 7])', steps: [
      s([], 'In this small example, the month starts on a Wednesday and has only 12 days.', head),
      s(1, 'Monday and Tuesday belong to the month before. So we start the list with two empty cells.', [...head, ...upto(2)]),
      s([2, 3], 'Now the loop adds the days. Day 1 lands under Wednesday by itself.', [...head, ...upto(7, 2)]),
      s([2, 3], 'The loop goes on until every day is in the list.', [...head, ...upto(14, 7)]),
      s([4, 5], 'To print it, we take seven cells at a time. The first seven are week one.', [...head, ...upto(14).map((c, i) => i > 1 && i < 7 ? { ...c, c: 'good' } : c)], r1),
      s([4, 5], 'The next seven are week two. That is the whole trick.', [...head, ...upto(14).map((c, i) => i > 6 ? { ...c, c: 'good' } : c)], r1 + '\n[6, 7, 8, 9, 10, 11, 12]')
    ] },
    start: '# Calendar\nimport calendar\n\ndef month_info(year, month):\n    # your code here\n    pass\n\nprint(month_info(2027, 1))\n',
    steps: [
      { t: 'Ask Python about the month', text: 'Python already knows about dates. In the calendar module, monthrange tells you two things: the weekday of day 1, where Monday is 0, and how many days the month has.', code: 'import calendar\nprint(calendar.monthrange(2028, 2))', do: 'Finish month_info. It should return the two values from calendar.monthrange for the year and month it receives.', hint: 'first, days = calendar.monthrange(year, month) stores both values. Then return first, days.', sol: s1,
        check: R`import calendar
f=ns.get("month_info"); assert callable(f), "Keep a function called month_info."
for y,m in [(2027,1),(2028,2)]:
    got=f(y,m); assert got is not None, "month_info returned nothing. Did you forget return?"
    assert tuple(got)==tuple(calendar.monthrange(y,m)), "For year %d, month %d the answer should be %r, but it was %r." % (y,m,tuple(calendar.monthrange(y,m)),got)` },
      { t: 'Fill the cells', text: 'Next we need a list with one item for each cell. It starts with empty text for the days before day 1. Then come the numbers.', code: 'print([""] * 3)', do: 'Write month_cells(year, month). Start with one empty text for each cell before day 1, add every day number, and return the list.', hint: 'cells = [""] * first makes the empty cells. Then loop over range(1, days + 1) and append each day.', sol: s2,
        check: R`import calendar
f=ns.get("month_cells"); assert callable(f), "Make a function called month_cells."
for y,m in [(2027,1),(2028,2),(2027,2)]:
    a,d=calendar.monthrange(y,m); got=f(y,m); assert isinstance(got,list), "month_cells should return a list."
    assert got[:a]==[""]*a, "Year %d, month %d should start with %d empty texts." % (y,m,a)
    assert got[a:]==list(range(1,d+1)), "After the empty cells, the days should go from 1 to %d." % d` },
      { t: 'Draw the month', text: 'Now we print seven cells on each line. In an f-string, the greater than sign and a 3 push the text to the right, so that it is always three characters wide. That keeps the columns straight.', code: 'week = ["", 1, 2, 10]\nprint(" ".join(f"{day:>3}" for day in week))', do: 'Write show_month(year, month). Print the line Mon Tue Wed Thu Fri Sat Sun, and then one line for each week. Call it for January 2027.', hint: 'for start in range(0, len(cells), 7): takes you from week to week. cells[start:start + 7] is one week.', sol: s3,
        check: R`import calendar,io,contextlib
f=ns.get("show_month"); assert callable(f), "Make a function called show_month."
if f.__code__.co_argcount==3: f=lambda y,m,g=f: g(y,m,{}) # code from step 4
for y,m in [(2027,1),(2028,2)]:
    b=io.StringIO()
    with contextlib.redirect_stdout(b): f(y,m)
    L=[x for x in b.getvalue().splitlines() if x.strip()]; H=[i for i,x in enumerate(L) if x.split()==["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]]
    assert H, "Print this line first: Mon Tue Wed Thu Fri Sat Sun"
    a,d=calendar.monthrange(y,m); W=([""]*a)+list(range(1,d+1)); W=[W[i:i+7] for i in range(0,len(W),7)]; G=L[H[0]+1:]
    assert len(G)>=len(W), "Year %d, month %d needs %d week lines, but there are %d." % (y,m,len(W),len(G))
    for w,g in zip(W,G):
        want=" ".join("%3s" % x for x in w); assert g.rstrip()==want.rstrip(), "One week should look like this: %s" % want.strip()
assert "Mon" in out, "Call show_month(2027, 1) at the end, so the month appears on the screen."` },
      { t: 'Mark your important days', text: 'A dictionary is perfect for events. The key is the day, and the value is what happens on it.', do: 'Give show_month a third argument called events. Put a star in front of a day that has an event, such as *14. Under the month, print each event day with its text. Call it with a dictionary called events that has at least two events.', hint: 'While you build a week, use if day in events: and add f"*{day}" instead of day. After the weeks, loop over sorted(events).', sol: s4,
        check: R`import io,contextlib
f=ns.get("show_month"); E=ns.get("events")
assert isinstance(E,dict) and len(E)>=2, "Make a dictionary called events with at least two events."
assert callable(f) and f.__code__.co_argcount==3, "show_month should accept three arguments: year, month and events."
b=io.StringIO()
with contextlib.redirect_stdout(b): f(2027,1,{9:"Test event"})
t=b.getvalue()
assert "*9" in t.replace("* 9","*9"), "Day 9 has an event in my test, so it should appear as *9."
assert t.count("*")==1, "Only days with an event should get a star."
assert "  4   5   6   7   8  *9  10" in t, "Keep the columns straight. Use :>3 for the starred days too, so this week looks like: 4   5   6   7   8  *9  10"
assert any("Test event" in x and "9" in x for x in t.splitlines()), "Under the month, print the day number and the text of each event."
for d,x in E.items(): assert str(x) in out, "Call show_month with your events, so that this one appears: %s" % x` }
    ],
    pc: { file: 'calendar_app.py', q: 'A calendar window. Use the arrows to change the month, and click a day to write a note.', after: 'A calendar window opens. Your notes are saved in calendar_notes.json, in the folder where the program is.', ideas: 'Start the week on Sunday, or give holidays their own color.', code: R`# A calendar with notes. It uses only what comes with Python.
import calendar
import json
import tkinter as tk
from datetime import date
from pathlib import Path
from tkinter import simpledialog

FILE = Path(__file__).with_name("calendar_notes.json")


def load():
    try:
        return json.loads(FILE.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return {}  # the first time, there is no file yet


class Calendar:
    def __init__(self, window):
        self.window = window
        window.title("My calendar")
        self.notes = load()
        self.today = date.today()
        self.year, self.month = self.today.year, self.today.month
        top = tk.Frame(window)
        top.pack(fill="x", padx=8, pady=8)
        tk.Button(top, text="<", width=4, command=lambda: self.move(-1)).pack(side="left")
        tk.Button(top, text=">", width=4, command=lambda: self.move(1)).pack(side="right")
        self.title = tk.Label(top, font=("Segoe UI", 16, "bold"))
        self.title.pack()
        self.grid = tk.Frame(window)
        self.grid.pack(padx=8)
        self.list = tk.Label(window, justify="left", anchor="w", font=("Segoe UI", 11))
        self.list.pack(fill="x", padx=8, pady=8)
        self.draw()

    def move(self, step):
        self.month += step
        if self.month == 0:
            self.year, self.month = self.year - 1, 12
        elif self.month == 13:
            self.year, self.month = self.year + 1, 1
        self.draw()

    def key(self, day):
        return f"{self.year}-{self.month:02}-{day:02}"

    def draw(self):
        for old in self.grid.winfo_children():
            old.destroy()
        self.title.config(text=f"{calendar.month_name[self.month]} {self.year}")
        for column, name in enumerate(calendar.day_abbr):
            tk.Label(self.grid, text=name).grid(row=0, column=column)
        first, days = calendar.monthrange(self.year, self.month)
        lines = []
        for day in range(1, days + 1):
            place = first + day - 1
            note = self.notes.get(self.key(day))
            color = "#ffd43b" if note else "#cfe5f7" if date(self.year, self.month, day) == self.today else "#ffffff"
            button = tk.Button(self.grid, text=day, width=5, height=2, bg=color, fg="#10273b", command=lambda d=day: self.edit(d))
            button.grid(row=place // 7 + 1, column=place % 7, padx=1, pady=1)
            if note:
                lines.append(f"{day}: {note}")
        self.list.config(text="\n".join(lines) or "Click a day to add a note.")

    def edit(self, day):
        old = self.notes.get(self.key(day), "")
        text = simpledialog.askstring("Note", f"Note for day {day}. Leave it empty to remove it.", initialvalue=old, parent=self.window)
        if text is None:
            return  # Cancel was pressed
        if text.strip():
            self.notes[self.key(day)] = text.strip()
        else:
            self.notes.pop(self.key(day), None)
        FILE.write_text(json.dumps(self.notes, indent=2, ensure_ascii=False), encoding="utf-8")
        self.draw()


if __name__ == "__main__":
    window = tk.Tk()
    Calendar(window)
    window.mainloop()
` }
  });
}

/* ---------- QUIZ GAME ---------- */
{
  const row = (i, a, b, c = '', d = c) => [n('a' + i, a, 24, 30 + i * 24, c, 30), n('b' + i, b, 60, 30 + i * 24, d, 30)], lab = [n('la', 'answer', 24, 12, 'lab'), n('lb', 'correct', 60, 12, 'lab'), n('ls', 'score', 88, 12, 'lab')], sc = (v, c = '') => n('s', v, 88, 30, c, 14);
  const Qs = R`questions = [
    {"q": "What is the capital of France?", "a": "Paris"},
    {"q": "How many days are in a week?", "a": "7"},
    {"q": "Which planet do we live on?", "a": "Earth"},
]
`;
  const s1 = Qs + R`
for item in questions:
    print(item["q"])
`, right = R`
def is_right(answer, correct):
    return answer.strip().lower() == correct.strip().lower()
`, s2 = Qs + right + R`
print(is_right(" paris ", "Paris"))
print(is_right("Rome", "Paris"))
`, playf = R`
def play(questions, answers):
    score = 0
    for item, answer in zip(questions, answers):
        print(item["q"], answer)
        if is_right(answer, item["a"]):
            print("Correct!")
            score += 1
        else:
            print("No. The answer is", item["a"])
    return score
`, s3 = Qs + right + playf + R`
print("Score:", play(questions, ["paris", "8", "Earth"]))
`, s4 = Qs + right + playf + R`
def message(score, total):
    percent = score / total * 100
    if percent >= 80:
        return "Great work"
    elif percent >= 50:
        return "Good try"
    else:
        return "Keep practicing"

score = play(questions, ["paris", "8", "Earth"])
print(score, "of", len(questions), message(score, len(questions)))
`;
  PROJECTS.push({
    id: 'quiz', name: 'Quiz game', after: 8,
    intro: 'Build a quiz that asks questions, checks the answers and gives a score. You can use it to study for any subject.',
    open: 'You have answered plenty of quizzes in this course. Now you will build one yourself, and you will see that there is no magic inside.',
    demo: { code: 'score = 0\npairs = [("7", "7"), ("Rome", "Paris")]\nfor answer, correct in pairs:\n    if answer == correct:\n        score += 1\nprint(score)', steps: [
      s([1, 2], 'The score starts at 0. Each pair holds what the player typed and the correct answer.', [...lab, ...row(0, '"7"', '"7"'), ...row(1, '"Rome"', '"Paris"'), sc(0, 'hot')]),
      s([3, 4], 'The loop takes the first pair and compares the two values.', [...lab, ...row(0, '"7"', '"7"', 'hot'), ...row(1, '"Rome"', '"Paris"'), sc(0)]),
      s(5, 'They are the same, so the score goes up by 1.', [...lab, ...row(0, '"7"', '"7"', 'good'), ...row(1, '"Rome"', '"Paris"'), sc(1, 'hot')]),
      s([3, 4], 'Rome is not Paris, so Python skips the line that adds a point.', [...lab, ...row(0, '"7"', '"7"', 'good'), ...row(1, '"Rome"', '"Paris"', 'bad', ''), sc(1)]),
      s(6, 'The loop is finished, and the final score is 1.', [...lab, ...row(0, '"7"', '"7"', 'good'), ...row(1, '"Rome"', '"Paris"', 'bad', ''), sc(1, 'good')], '1')
    ] },
    start: '# Quiz game\nquestions = [\n    {"q": "What is the capital of France?", "a": "Paris"},\n    # add two more questions here\n]\n\n# print every question with a loop\n',
    steps: [
      { t: 'Store the questions', text: 'Each question is a small dictionary. The key q holds the question, and the key a holds the answer. All of them live in one list.', do: 'Add at least two questions of your own to the list. Then use a loop to print the text of every question.', hint: 'Copy the first dictionary, change the texts, and keep the comma at the end. In the loop, item["q"] is the question.', sol: s1,
        check: R`Q=ns.get("questions"); assert isinstance(Q,list) and len(Q)>=3, "The list called questions should have at least three questions."
for x in Q:
    assert isinstance(x,dict) and "q" in x and "a" in x, 'Every question needs the keys "q" and "a".'
    assert isinstance(x["a"],str), "Write every answer as text, in quotes."
    assert str(x["q"]) in out, "This question was not printed: %s" % x["q"]` },
      { t: 'Check an answer fairly', text: 'A player may type extra spaces, or forget a capital letter. That should still count. The method strip removes spaces at both ends, and lower makes every letter small.', code: 'print("  PARIS ".strip().lower())', do: 'Write is_right(answer, correct). It returns True when the two texts match after strip and lower, and False when they do not.', hint: 'Use strip and lower on both texts, compare them with ==, and return the result.', sol: s2,
        check: R`f=ns.get("is_right"); assert callable(f), "Make a function called is_right."
for a,c,w in [("Paris","Paris",True),("  paris ","Paris",True),("EARTH","Earth",True),("Rome","Paris",False)]:
    assert f(a,c) is w, "is_right(%r, %r) should return %r, but it returned %r." % (a,c,w,f(a,c))` },
      { t: 'Play the game', text: 'Now we connect the pieces. This box cannot wait for typing, so we give the function a list of answers. The version for your computer asks a real player.', code: 'for a, b in zip(["x", "y"], [1, 2]):\n    print(a, b)', do: 'Write play(questions, answers). It goes through both lists together, prints whether each answer is right, and returns the score. Call it with a list of answers.', hint: 'zip(questions, answers) gives you one question and one answer at a time. Start with score = 0 and return it after the loop.', sol: s3,
        check: R`import io,contextlib
f=ns.get("play"); assert callable(f), "Make a function called play."
Q=[{"q":"One?","a":"1"},{"q":"Two?","a":"Two"},{"q":"Three?","a":"3"}]
b=io.StringIO()
with contextlib.redirect_stdout(b): r=[f(Q,["1"," two","3"]),f(Q,["x","two","x"]),f(Q,["x","x","x"])]
assert r[0] is not None, "play should return the score."
assert r==[3,1,0], "I tried three games that should score 3, 1 and 0. Your scores were %r." % (r,)
def says(a):
    b=io.StringIO()
    with contextlib.redirect_stdout(b): f(Q[:1],[a])
    return b.getvalue().replace("1","").replace("zz","").split()
assert says("1")!=says("zz"), "Print whether each answer is right. A right and a wrong answer should show different messages."
assert out.strip(), "Call play with your own answers and print the score."` },
      { t: 'Give a final message', text: 'A score of 2 means little by itself. Is it 2 of 3, or 2 of 20? A percentage makes it fair.', do: 'Write message(score, total). From 80 percent, return Great work. From 50 percent, return Good try. Below that, return Keep practicing. Print the message after a game.', hint: 'percent = score / total * 100. Then use if percent >= 80, elif percent >= 50, and else.', sol: s4,
        check: R`f=ns.get("message"); assert callable(f), "Make a function called message."
for s,t,w in [(10,10,"Great work"),(8,10,"Great work"),(7,10,"Good try"),(5,10,"Good try"),(4,10,"Keep practicing"),(0,3,"Keep practicing")]:
    g=str(f(s,t)).strip().rstrip("!.").lower(); assert g==w.lower(), "%d of %d should give: %s. It gave: %s" % (s,t,w,f(s,t))
assert src.count("message(")>1, "Call message with the score of your game, and print what it returns."
assert any(m in out.lower() for m in ["great work","good try","keep practicing"]), "Print the message after your game."` }
    ],
    pc: { file: 'quiz_game.py', q: 'The full quiz game. It mixes the questions, waits for your typing and shows your score.', after: 'The quiz starts in the same window. Press Ctrl + C to stop early.', ideas: 'Replace the questions with ones from your own subject, or save the best score in a file.', code: R`# A quiz game for the PowerShell window. Change the questions to study anything you like.
import random

questions = [
    {"q": "What is the capital of France?", "a": "Paris"},
    {"q": "How many days are in a week?", "a": "7"},
    {"q": "Which planet do we live on?", "a": "Earth"},
    {"q": "What is 12 times 12?", "a": "144"},
    {"q": "Which Python word defines a function?", "a": "def"},
]


def is_right(answer, correct):
    return answer.strip().lower() == correct.strip().lower()


def play(questions):
    score = 0
    for number, item in enumerate(questions, start=1):
        answer = input(f"{number}. {item['q']} ")
        if is_right(answer, item["a"]):
            print("   Correct!")
            score += 1
        else:
            print("   No. The answer is", item["a"])
    return score


def message(score, total):
    percent = score / total * 100
    if percent >= 80:
        return "Great work"
    if percent >= 50:
        return "Good try"
    return "Keep practicing"


if __name__ == "__main__":
    again = "y"
    while again == "y":
        random.shuffle(questions)
        score = play(questions)
        print(f"\nYou got {score} of {len(questions)}. {message(score, len(questions))}!\n")
        again = input("Play again? Type y for yes: ").strip().lower()
` }
  });
}

/* ---------- TO-DO LIST ---------- */
{
  const z = n('z', 'tasks', 50, 50, 'zone', 88, 90), t = (i, text, done, c = '') => [n('t' + i, `"${text}"`, 34, 38 + i * 28, c, 38), n('d' + i, `done: ${done}`, 72, 38 + i * 28, c, 34)];
  const add = R`tasks = []

def add(text):
    tasks.append({"text": text, "done": False})
`, show = R`
def show():
    for number, task in enumerate(tasks, start=1):
        mark = "x" if task["done"] else " "
        print(f"{number}. [{mark}] {task['text']}")
`, fin = R`
def finish(number):
    if number < 1 or number > len(tasks):
        return False
    tasks[number - 1]["done"] = True
    return True
`, use = 'add("Study Python")\nadd("Check the grades")\n';
  const s1 = add + '\n' + use + 'print(tasks)\n', s2 = add + show + '\n' + use + 'show()\n', s3 = add + show + fin + '\n' + use + 'finish(1)\nshow()\n';
  const s4 = 'import json\n\n' + add + show + fin + R`
def save():
    with open("tasks.json", "w") as file:
        json.dump(tasks, file)

def load():
    try:
        with open("tasks.json") as file:
            return json.load(file)
    except FileNotFoundError:
        return []

` + use + 'finish(1)\nsave()\nprint(load())\n';
  PROJECTS.push({
    id: 'todo', name: 'To-do list', after: 9,
    intro: 'Build a to-do list that adds tasks, ticks them off, and remembers them after the program closes.',
    open: 'Most apps you use every day do four things. They add something, show it, change it, and save it. Learn that with a to-do list, and you can build many other programs.',
    demo: { code: 'tasks = []\ntasks.append({"text": "Study", "done": False})\ntasks.append({"text": "Rest", "done": False})\ntasks[0]["done"] = True\nfor task in tasks:\n    print(task["text"], task["done"])', steps: [
      s(1, 'We start with an empty list.', [z]),
      s(2, 'Each task is a small dictionary: its text, and whether it is done.', [z, ...t(0, 'Study', 'False', 'hot')]),
      s(3, 'A second task joins the end of the list.', [z, ...t(0, 'Study', 'False'), ...t(1, 'Rest', 'False', 'hot')]),
      s(4, 'To tick off a task, we find it by its index and change done to True.', [z, ...t(0, 'Study', 'True', 'hot'), ...t(1, 'Rest', 'False')]),
      s([5, 6], 'The loop shows every task. Your program will print neat boxes instead.', [z, ...t(0, 'Study', 'True', 'good'), ...t(1, 'Rest', 'False', 'good')], 'Study True\nRest False')
    ] },
    start: '# To-do list\ntasks = []\n\ndef add(text):\n    # your code here\n    pass\n\nadd("Study Python")\nadd("Check the grades")\nprint(tasks)\n',
    steps: [
      { t: 'Add tasks', text: 'A task needs two facts: what to do, and whether it is finished. A new task is never finished yet.', do: 'Finish the function add. It appends a dictionary to tasks with the key text for the words, and the key done set to False.', hint: 'tasks.append({"text": text, "done": False})', sol: s1,
        check: R`T=ns.get("tasks"); f=ns.get("add"); assert isinstance(T,list) and callable(f), "Keep the list called tasks and the function called add."
T.clear(); f("A test"); f("Another"); T=ns["tasks"]
assert T==[{"text":"A test","done":False},{"text":"Another","done":False}], "After adding two tasks, the list should hold two dictionaries with the keys text and done. It holds: %r" % (T,)` },
      { t: 'Show the list', text: 'People start counting at 1. The function enumerate gives you a number and an item together, and it can start at 1.', code: 'for number, fruit in enumerate(["apple", "mango"], start=1):\n    print(number, fruit)', do: 'Write show(). Print one line for each task, such as 1. [ ] Study Python. Put an x in the box when the task is done.', hint: 'mark = "x" if task["done"] else " " chooses the mark. Then print f"{number}. [{mark}] {task[\'text\']}".', sol: s2,
        check: R`import io,contextlib
f=ns.get("show"); T=ns.get("tasks"); assert callable(f), "Make a function called show."
T[:]=[{"text":"First","done":False},{"text":"Second","done":True}]; b=io.StringIO()
with contextlib.redirect_stdout(b): f()
L=[x.strip() for x in b.getvalue().strip().splitlines()]
assert L==["1. [ ] First","2. [x] Second"], "I expected the lines 1. [ ] First and 2. [x] Second. Your function printed: %s" % " / ".join(L)
assert "[ ]" in out, "Call show() at the end."` },
      { t: 'Tick off a task', text: 'The player sees number 1, but the list calls it index 0. So we subtract 1. We also protect the program from numbers that do not exist.', do: 'Write finish(number). If there is no task with that number, return False. If there is one, set its done to True and return True.', hint: 'First: if number < 1 or number > len(tasks): return False. After that, change tasks[number - 1]["done"].', sol: s3,
        check: R`f=ns.get("finish"); T=ns.get("tasks"); assert callable(f), "Make a function called finish."
T[:]=[{"text":"First","done":False},{"text":"Second","done":False}]
try: r=[f(2),f(3),f(0)]
except IndexError: raise AssertionError("A number that is too big still stops the program. Check it first.")
assert [x["done"] for x in T]==[False,True], "finish(2) should tick off only the second task. Remember to subtract 1. Number 0 should change nothing."
assert r==[True,False,False], "finish should return True for task 2 of 2, and False for numbers 3 and 0. It returned %r." % (r,)` },
      { t: 'Save and load', text: 'When a program closes, its lists are gone. JSON is a simple text format that keeps lists and dictionaries in a file. The first time, there is no file yet, so we expect that error.', code: 'import json\nwith open("demo.json", "w") as file:\n    json.dump([1, 2], file)\nwith open("demo.json") as file:\n    print(json.load(file))', do: 'Write save(), which puts tasks into a file called tasks.json. Write load(), which returns the list from that file, or an empty list when the file does not exist.', hint: 'Use json.dump(tasks, file) to save. In load, put the open line inside try, and return [] under except FileNotFoundError.', sol: s4,
        check: R`import os,json
a,b,T=ns.get("save"),ns.get("load"),ns.get("tasks"); assert callable(a) and callable(b), "Make two functions called save and load."
if os.path.exists("tasks.json"): os.remove("tasks.json")
try: r=b()
except FileNotFoundError: raise AssertionError("load stops when there is no file yet. Catch FileNotFoundError.")
assert r==[], "Without a file, load should return an empty list. It returned %r." % (r,)
T[:]=[{"text":"Keep me","done":True}]; a()
assert os.path.exists("tasks.json"), "save should make a file called tasks.json."
assert json.load(open("tasks.json"))==T, "The file should hold the whole list of tasks."
assert b()==T, "load should return the saved list. It returned %r." % (b(),)` }
    ],
    pc: { file: 'todo_app.py', q: 'A to-do list with a small menu. It saves after every change.', after: 'A menu appears in the same window. Your tasks are saved in tasks.json, in the folder where the program is.', ideas: 'Add a due date to each task, or build a window for it with what you learn in the lesson Desktop apps.', code: R`# A to-do list for the PowerShell window. It uses only what comes with Python.
import json
from pathlib import Path

FILE = Path(__file__).with_name("tasks.json")


def load():
    try:
        return json.loads(FILE.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return []  # the first time, there is no file yet


def save(tasks):
    FILE.write_text(json.dumps(tasks, indent=2, ensure_ascii=False), encoding="utf-8")


def show(tasks):
    print()
    if not tasks:
        print("Your list is empty.")
    for number, task in enumerate(tasks, start=1):
        mark = "x" if task["done"] else " "
        print(f"{number}. [{mark}] {task['text']}")


def ask_number(tasks):
    """Return the index of the chosen task, or None if the number is wrong."""
    try:
        number = int(input("Task number: "))
    except ValueError:
        number = 0
    if 1 <= number <= len(tasks):
        return number - 1
    print("There is no task with that number.")
    return None


def main():
    tasks = load()
    while True:
        show(tasks)
        choice = input("\na = add, f = finish, d = delete, q = quit: ").strip().lower()
        if choice == "a":
            text = input("What do you need to do? ").strip()
            if text:
                tasks.append({"text": text, "done": False})
        elif choice in ("f", "d"):
            index = ask_number(tasks)
            if index is not None and choice == "f":
                tasks[index]["done"] = True
            elif index is not None:
                tasks.pop(index)
        elif choice == "q":
            break
        save(tasks)


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- GRADE REPORT ---------- */
{
  const X = [16, 38, 60, 84], H = ['name', 'quiz', 'exam', 'average'], hd = k => H.slice(0, k).map((h, i) => n('h' + i, h, X[i], 14, 'lab')), r = (i, v, c = []) => v.map((x, k) => n(`r${i}${k}`, x, X[k], 38 + i * 24, c[k] || '', 19));
  const data = R`import pandas as pd

df = pd.DataFrame({
    "name": ["Ana", "Ben", "Carla", "Dan", "Ella", "Felix"],
    "section": ["A", "A", "A", "B", "B", "B"],
    "quiz": [88, 70, 95, 60, 82, 74],
    "exam": [92, 65, 90, 71, 78, 80],
    "project": [85, 78, 97, 68, 90, 77],
})
`, avg = R`
parts = ["quiz", "exam", "project"]
df["average"] = df[parts].mean(axis=1).round(1)
`, res = R`
def result(average):
    if average >= 75:
        return "Pass"
    return "Needs help"

df["result"] = df["average"].apply(result)
`, sum = R`
class_average = round(df["average"].mean(), 1)
by_section = df.groupby("section")["average"].mean().round(1)
hardest = df[parts].mean().idxmin()
`;
  const s1 = data + avg + 'print(df)\n', s2 = data + avg + res + 'print(df[["name", "average", "result"]])\n', s3 = data + avg + res + sum + 'print("Class average:", class_average)\nprint(by_section)\nprint("Hardest part:", hardest)\n';
  const s4 = data.replace('import pandas as pd\n', 'import pandas as pd\nimport matplotlib.pyplot as plt\n') + avg + res + sum + R`
table = df.sort_values("average")
colors = ["tab:blue" if a >= 75 else "tab:red" for a in table["average"]]
plt.barh(table["name"], table["average"], color=colors)
plt.axvline(75, color="black", linestyle="--")
plt.xlabel("Average")
plt.title("Student averages (passing mark 75)")
plt.show()
`;
  PROJECTS.push({
    id: 'grades', name: 'Student grade report', after: 20,
    intro: 'Turn a table of scores into averages, results and a chart that shows who needs help. This is a real data project. All the students are made up.',
    open: 'This project is real data work. We start with plain scores, and we finish with something a teacher can use: who is doing well, who needs help, and which part was the hardest.',
    demo: { code: 'import pandas as pd\ndf = pd.DataFrame({"name": ["Ana", "Ben"],\n                   "quiz": [80, 60],\n                   "exam": [90, 70]})\ndf["average"] = df[["quiz", "exam"]].mean(axis=1)\nprint((df["average"] >= 75).sum())', steps: [
      s([2, 3, 4], 'Each row is one student, and each column is one kind of score.', [...hd(3), ...r(0, ['Ana', 80, 90]), ...r(1, ['Ben', 60, 70])]),
      s(5, 'We pick the two score columns. With axis=1, pandas works across each row.', [...hd(3), ...r(0, ['Ana', 80, 90], ['', 'hot', 'hot']), ...r(1, ['Ben', 60, 70], ['', 'hot', 'hot'])]),
      s(5, 'The averages become a new column. Every student is calculated at the same time.', [...hd(4), ...r(0, ['Ana', 80, 90, '85.0'], ['', '', '', 'hot']), ...r(1, ['Ben', 60, 70, '65.0'], ['', '', '', 'hot'])]),
      s(6, 'Now we compare each average with the passing mark, 75. Ana passes, and Ben needs help.', [...hd(4), ...r(0, ['Ana', 80, 90, '85.0'], ['', '', '', 'good']), ...r(1, ['Ben', 60, 70, '65.0'], ['', '', '', 'bad'])]),
      s(6, 'True counts as 1, so the sum tells us how many students passed.', [...hd(4), ...r(0, ['Ana', 80, 90, '85.0'], ['good', '', '', 'good']), ...r(1, ['Ben', 60, 70, '65.0'], ['', '', '', 'bad'])], '1')
    ] },
    start: '# Student grade report. These students are made up.\n' + data + '\nparts = ["quiz", "exam", "project"]\n# add the average column here\n\nprint(df)\n',
    steps: [
      { t: 'Calculate each average', text: 'The table has three scores for every student. We want one new column with the average, rounded to one decimal.', do: 'Add a column called average. It is the mean of the quiz, exam and project columns for each student, rounded to 1 decimal.', hint: 'df["average"] = df[parts].mean(axis=1).round(1). Without axis=1 you get the mean of each column instead.', sol: s1,
        check: R`df=ns.get("df"); assert df is not None and "average" in getattr(df,"columns",[]), "Add a column called average to df."
w=df[["quiz","exam","project"]].mean(axis=1).round(1)
assert ((df["average"]-w).abs()<0.06).all(), "The averages are not right yet. For %s it should be %s. Did you use axis=1?" % (df["name"].iloc[0],w.iloc[0])
assert "average" in out, "Print df, so you can see the new column."` },
      { t: 'Pass or needs help', text: 'A function can decide the result for one student. The method apply then runs that function for every value in a column.', do: 'Write result(average). It returns Pass from 75 and Needs help below 75. Use apply to make a new column called result.', hint: 'After the function, write df["result"] = df["average"].apply(result). There are no brackets after result.', sol: s2,
        check: R`df=ns.get("df"); f=ns.get("result"); assert callable(f), "Make a function called result."
for v,w in [(75,"Pass"),(74.9,"Needs help"),(100,"Pass")]: assert f(v)==w, "result(%s) should return %s, but it returned %r." % (v,w,f(v))
assert "result" in df.columns, "Add a column called result to df."
assert list(df["result"])==["Pass" if a>=75 else "Needs help" for a in df["average"]], "The result column does not match the averages."` },
      { t: 'Summarize the class', text: 'Now we answer questions about the whole class. With groupby we compare sections, and idxmin gives the name of the lowest value.', do: 'Make three variables. class_average is the mean of all averages, rounded to 1 decimal. by_section is the mean average of each section. hardest is the part with the lowest mean. Print all three.', hint: 'df.groupby("section")["average"].mean() compares the sections. df[parts].mean().idxmin() finds the hardest part.', sol: s3,
        check: R`df=ns["df"]; P=["quiz","exam","project"]
c=ns.get("class_average"); assert c is not None, "Make a variable called class_average."
assert abs(float(c)-df["average"].mean())<0.06, "class_average should be %.1f, but it is %s." % (df["average"].mean(),c)
b=ns.get("by_section"); assert b is not None, "Make a variable called by_section."
w=df.groupby("section")["average"].mean()
if hasattr(b,"columns"):
    if "section" in b.columns: b=b.set_index("section")
    assert "average" in b.columns, "by_section should hold the mean average of each section."
    b=b["average"]
assert set(w.index)<=set(getattr(b,"index",[])), "by_section should have one value for each section. Use groupby on the section column."
assert all(abs(float(b[k])-w[k])<0.06 for k in w.index), "by_section should hold the mean average of each section."
assert ns.get("hardest")==df[P].mean().idxmin(), "hardest should be %s, but it is %r." % (df[P].mean().idxmin(),ns.get("hardest"))
assert str(ns["hardest"]) in out, "Print your three answers."` },
      { t: 'Draw the report', text: 'A chart lets a busy teacher see the answer in two seconds. We use horizontal bars, because names are easy to read that way, and a line at the passing mark.', do: 'Draw a horizontal bar chart with one bar for each student average. Add a line at 75, a label for the average axis, and a title.', hint: 'plt.barh(names, averages) draws the bars, and plt.axvline(75) draws the line. Finish with plt.xlabel, plt.title and plt.show.', sol: s4,
        check: R`import sys
assert "matplotlib.pyplot" in sys.modules, "Import matplotlib.pyplot as plt."
plt=sys.modules["matplotlib.pyplot"]; assert plt.get_fignums(), "No chart was drawn yet."
ax=plt.gcf().axes; assert ax, "No chart was drawn yet."
ax=ax[0]; W=sorted(round(float(p.get_width()),1) for p in ax.patches); df=ns["df"]
assert W==sorted(round(float(a),1) for a in df["average"]), "Use plt.barh to draw one bar for each student average."
assert any(len(l.get_xdata()) and all(abs(float(x)-75)<0.01 for x in l.get_xdata()) for l in ax.lines), "Add the passing line with plt.axvline(75)."
assert ax.get_xlabel().strip(), "Add a label with plt.xlabel."
assert ax.get_title().strip(), "Add a title with plt.title."` }
    ],
    pc: { file: 'grade_report.py', install: 'python -m pip install pandas matplotlib', q: 'A report you can use with your own class list. It reads scores from grades.csv, which you can edit in Excel.', after: 'The first time, it makes a sample grades.csv for you to edit. Then it saves grade_report.csv and grade_chart.png in the same folder.', ideas: 'Add attendance, or give the exam more weight than the quiz. Keep real student grades private.', code: R`# Reads grades.csv and makes a report and a chart. The sample students are made up.
from pathlib import Path

import matplotlib
matplotlib.use("Agg")  # save the chart as a picture instead of opening a window
import matplotlib.pyplot as plt
import pandas as pd

FOLDER = Path(__file__).parent
PASSING = 75
SAMPLE = """name,section,quiz,exam,project
Ana,A,88,92,85
Ben,A,70,65,78
Carla,A,95,90,97
Dan,B,60,71,68
Ella,B,82,78,90
Felix,B,74,80,77
"""


def main():
    source = FOLDER / "grades.csv"
    if not source.exists():
        source.write_text(SAMPLE, encoding="utf-8-sig")  # this form keeps letters such as ñ correct in Excel
        print("Made a sample grades.csv. Edit it in Excel, save it, and run this again.")

    try:
        df = pd.read_csv(source, encoding="utf-8-sig")
    except UnicodeDecodeError:
        df = pd.read_csv(source, encoding="cp1252")  # Excel's ordinary CSV format on Windows
    parts = [c for c in df.columns if c not in ("name", "section")]  # every other column is a score
    for part in parts:
        df[part] = pd.to_numeric(df[part], errors="coerce")  # text such as "absent" becomes a gap
    gaps = df[df[parts].isna().any(axis=1)]
    if len(gaps):
        print("Check these students, a score is missing:", ", ".join(gaps["name"].astype(str)))
    df = df.drop(gaps.index)
    if df.empty:
        print("There are no complete rows to report.")
        return

    df["average"] = df[parts].mean(axis=1).round(1)
    df["result"] = ["Pass" if a >= PASSING else "Needs help" for a in df["average"]]
    df = df.sort_values("average", ascending=False)

    print(df.to_string(index=False))
    print("\nClass average:", round(df["average"].mean(), 1))
    print("Hardest part:", df[parts].mean().idxmin())
    try:
        df.to_csv(FOLDER / "grade_report.csv", index=False, encoding="utf-8-sig")
    except PermissionError:
        raise SystemExit("grade_report.csv is open in another program. Close it, then run this again.")

    table = df.iloc[::-1]
    colors = ["tab:blue" if a >= PASSING else "tab:red" for a in table["average"]]
    plt.figure(figsize=(8, max(3, len(table) * 0.4)))
    plt.barh(range(len(table)), table["average"], color=colors, tick_label=table["name"])
    plt.axvline(PASSING, color="black", linestyle="--")
    plt.xlabel("Average")
    plt.title(f"Student averages (passing mark {PASSING})")
    plt.tight_layout()
    plt.savefig(FOLDER / "grade_chart.png", dpi=150)
    print("Saved grade_report.csv and grade_chart.png")


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- CLASS DATA STUDY (the big one) ---------- */
{
  const files = R`import pandas as pd
from pathlib import Path

# These lines make two practice files. Leave them as they are.
Path("students.csv").write_text("""student_id,name,section
101,Ana,A
102,Ben, a
103,Carla,B
104,Dan,b
105,Ella,B
106,Felix,A
""")
Path("scores.csv").write_text("""student_id,date,score
101,2027-01-15,80
102,2027-01-15,70
103,2027-01-15,92
104,2027-01-15,60
105,2027-01-15,85
106,2027-01-15,74
101,2027-01-15,80
101,2027-02-12,84
102,2027-02-12,68
103,2027-02-12,90
104,2027-02-12,66
105,2027-02-12,
106,2027-02-12,78
109,2027-02-12,88
101,2027-03-12,90
102,2027-03-12,74
103,2027-03-12,95
104,2027-03-12,78
105,2027-03-12,83
106,2027-03-12,82
""")
`;
  const s1 = files + R`
students = pd.read_csv("students.csv")
scores = pd.read_csv("scores.csv")
gaps = scores["score"].isna().sum()
print("Rows and columns:", scores.shape)
print("Missing scores:", gaps)
`, s2 = s1 + R`
scores = scores.drop_duplicates()
scores = scores.dropna(subset=["score"])
students["section"] = students["section"].str.strip().str.upper()
print("Clean scores:", len(scores))
print("Sections:", students["section"].unique().tolist())
`, s3 = s2 + R`
full = scores.merge(students, on="student_id", how="left")
unknown = full["name"].isna().sum()
full = full.dropna(subset=["name"])
print("Scores without a student:", unknown)
`, s4 = s3 + R`
full["date"] = pd.to_datetime(full["date"])
full["month"] = full["date"].dt.strftime("%Y-%m")
by_month = full.groupby("month")["score"].mean().round(1)
print(by_month)
`, s5 = s4 + R`
average = full.groupby("name")["score"].mean().round(1)
needs_help = average[average < 75].index.tolist()
table = full.pivot_table(index="name", columns="month", values="score")
change = table["2027-03"] - table["2027-01"]
most_improved = change.idxmax()
print("Needs help:", needs_help)
print("Most improved:", most_improved)
`, s6 = s5.replace('from pathlib import Path\n', 'import matplotlib.pyplot as plt\nfrom pathlib import Path\n') + R`
average.to_csv("report.csv")
plt.plot(by_month.index, by_month.values, marker="o")
plt.xlabel("Month")
plt.ylabel("Average score")
plt.title("Class average by month")
plt.show()
`;
  const T = (id, v, x, y, c = '', w = 15) => n(id, v, x, y, c, w), rows = [[1, 'Jan', 80], [2, 'Jan', 60], [1, 'Feb', 90], [2, 'Feb', 66]], nm = ['', 'Ana', 'Ben'];
  const lab = [n('h1', 'id', 9, 9, 'lab'), n('h2', 'month', 27, 9, 'lab'), n('h3', 'score', 46, 9, 'lab')], hn = n('h4', 'name', 66, 9, 'lab');
  const left = (c = '') => rows.flatMap(([a, b, d], i) => [T('a' + i, a, 9, 21 + i * 11, c, 11), T('b' + i, b, 27, 21 + i * 11), T('c' + i, d, 46, 21 + i * 11)]), names = (c = '') => rows.map(([a], i) => T('n' + i, nm[a], 66, 21 + i * 11, c, 17));
  const st = [n('g0', '1 is Ana', 87, 21, '', 24), n('g1', '2 is Ben', 87, 32, '', 24)];
  const piv = (h1 = '', h2 = '') => [n('p0', 'Jan', 40, 67, 'lab'), n('p1', 'Feb', 60, 67, 'lab'), n('q0', 'Ana', 18, 78, 'lab'), n('q1', 'Ben', 18, 91, 'lab'), T('w0', '80', 40, 78, h1), T('w1', '90', 60, 78, h1), T('w2', '60', 40, 91, h2), T('w3', '66', 60, 91, h2)];
  PROJECTS.push({
    id: 'study', name: 'Class data study', after: 20,
    intro: 'The big project. Take two messy files, clean them, combine them, work with the dates, and finish with a report and a chart. It has six steps and uses what you learned about tables, dates and charts. All the students are made up.',
    open: 'This is the biggest project in the course, and it is what a data analyst really does. You get two untidy files and one question: how is this class doing? We will answer it step by step.',
    demo: { code: 'import pandas as pd\nstudents = pd.DataFrame({"id": [1, 2], "name": ["Ana", "Ben"]})\nscores = pd.DataFrame({"id": [1, 2, 1, 2],\n                       "month": ["Jan", "Jan", "Feb", "Feb"],\n                       "score": [80, 60, 90, 66]})\nfull = scores.merge(students, on="id")\ntable = full.pivot_table(index="name", columns="month", values="score")\nchange = table["Feb"] - table["Jan"]\nprint(change.idxmax())', steps: [
      s([2, 3, 4, 5], 'One table has the scores, with only an id. The other table tells us who each id is.', [...lab, ...left(), ...st]),
      s(6, 'merge() looks up every id and adds the name.', [...lab, hn, ...left('hot'), ...names('hot'), ...st]),
      s(7, 'pivot_table() turns the long table around. Now there is one row for each student and one column for each month.', [...lab, hn, ...left(), ...names(), ...st, ...piv('good', 'good')]),
      s(8, 'Subtract one month from the other to see the change. Ana went up by 10, and Ben by 6.', [...lab, hn, ...left(), ...names(), ...st, ...piv(), T('z0', '+10', 83, 78, 'hot'), T('z1', '+6', 83, 91, 'hot')]),
      s(9, 'idxmax() gives the name that belongs to the largest value. Ana improved the most.', [...lab, hn, ...left(), ...names(), ...st, ...piv('good'), T('z0', '+10', 83, 78, 'good'), T('z1', '+6', 83, 91)], 'Ana')
    ] },
    start: files + '\n# read both files here\n',
    steps: [
      { t: 'Read and look', text: 'Never start calculating before you know what is in the files. First read them, then count the rows and the gaps.', code: 'import pandas as pd\ndf = pd.DataFrame({"x": [1, None]})\nprint(df.shape)\nprint(df["x"].isna().sum())', do: 'Read students.csv into a table named students, and scores.csv into a table named scores. Count the missing scores and store the number in gaps. Print the shape of scores and print gaps.', hint: 'pd.read_csv("scores.csv") reads a file. scores["score"].isna().sum() counts the gaps.', sol: s1,
        check: R`import pandas as pd
a,b=ns.get("students"),ns.get("scores")
assert isinstance(a,pd.DataFrame), "Read students.csv into a table named students."
assert isinstance(b,pd.DataFrame), "Read scores.csv into a table named scores."
assert "name" in a.columns and "score" in b.columns, "It looks as if the two files are swapped."
g=ns.get("gaps"); assert g is not None, "Store the number of missing scores in gaps."
assert not hasattr(g,"index"), "gaps should be one number. Count only the score column: scores['score'].isna().sum()."
assert int(g)==1, "There is 1 missing score, but gaps is %s." % g
assert "20" in out and "1" in out, "Print the shape of scores and the number of gaps."` },
      { t: 'Clean both tables', text: 'One score was typed twice, one is missing, and the sections are written in different ways. If we skip this step, every later answer is a little wrong.', do: 'Remove repeated rows and rows without a score from scores. In students, clean the section column, so that only A and B are left.', hint: 'Use drop_duplicates() and dropna(subset=["score"]), and save the results in scores. For the sections, use .str.strip().str.upper().', sol: s2,
        check: R`b=ns["scores"]; a=ns["students"]
assert not b.duplicated().any(), "scores still has a repeated row. Did you save the result of drop_duplicates()?"
assert b["score"].notna().all(), "scores still has a missing score."
assert len(b)==18, "scores should have 18 rows now, but it has %d." % len(b)
S=sorted(a["section"].unique()); assert S==["A","B"], "The sections should be only A and B. Now they are %s." % S
assert len(a)==6, "students should still have 6 rows."` },
      { t: 'Combine them', text: 'Now each score gets a name and a section. A left merge keeps every score, so we can see whether some of them belong to nobody.', do: 'Merge scores with students on student_id into a table named full, and keep every score. Count the scores without a name and store the number in unknown. Then remove those rows from full.', hint: 'full = scores.merge(students, on="student_id", how="left"). Rows without a name have a gap in full["name"].', sol: s3,
        check: R`f=ns.get("full"); assert f is not None, "Store the merged table in full."
assert "name" in f.columns and "score" in f.columns, "full should have both the name and the score column."
u=ns.get("unknown"); assert u is not None, "Store the number of scores without a name in unknown."
assert int(u)==1, "One score belongs to nobody, but unknown is %s. Use how='left', and count before you remove the row." % u
assert f["name"].notna().all(), "Remove the rows without a name from full."
assert len(f)==17, "full should have 17 rows now, but it has %d." % len(f)` },
      { t: 'Follow the months', text: 'Is the class getting better or worse? For that we need the month of every score. Text such as 2027-01 is a good choice, because it sorts correctly.', do: 'Turn the date column of full into real dates. Add a column named month with text such as 2027-01. Then store the mean score of each month in by_month, rounded to 1 decimal, and print it.', hint: 'full["date"].dt.strftime("%Y-%m") makes the text. Then group by month and take the mean of score.', sol: s4,
        check: R`import pandas as pd
f=ns["full"]; assert pd.api.types.is_datetime64_any_dtype(f["date"]), "The date column is still text. Use pd.to_datetime and save the result in full."
assert "month" in f.columns, "Add a column named month to full."
assert sorted(set(map(str,f["month"])))==["2027-01","2027-02","2027-03"], "month should hold text such as 2027-01."
b=ns.get("by_month"); assert b is not None, "Store the monthly means in by_month."
b=b["score"] if hasattr(b,"columns") and "score" in b.columns else b
w=f.groupby("month")["score"].mean()
assert len(b)==3 and all(abs(float(x)-y)<0.06 for x,y in zip(b,w)), "by_month should hold the mean score of each month: %s." % [round(x,1) for x in w]
assert out.count("2027-0")>=3, "Remember to print by_month."` },
      { t: 'Find who needs you', text: 'Averages by student show who needs help. pivot_table makes one row for each student and one column for each month, so we can also see who improved.', code: 'import pandas as pd\ndf = pd.DataFrame({"who": ["a", "a"], "month": ["m1", "m2"], "score": [5, 9]})\nprint(df.pivot_table(index="who", columns="month", values="score"))', do: 'Store the mean score of each student in average. Make a list named needs_help with the names of students below 75. Then find who gained the most from 2027-01 to 2027-03, and store that name in most_improved. Print both answers.', hint: 'average[average < 75].index.tolist() gives the names. For the change, make a pivot table and subtract table["2027-01"] from table["2027-03"]. Then use idxmax().', sol: s5,
        check: R`f=ns["full"]; w=f.groupby("name")["score"].mean()
a=ns.get("average"); assert a is not None, "Store the mean of each student in average."
a=a["score"] if hasattr(a,"columns") and "score" in a.columns else a
assert len(a)==6 and sorted(round(float(x),1) for x in a)==sorted(round(x,1) for x in w), "average should hold the mean score of each of the 6 students."
h=ns.get("needs_help"); assert h is not None, "Make a list named needs_help."
assert sorted(h)==["Ben","Dan"], "needs_help should hold Ben and Dan, but it holds %s." % list(h)
m=ns.get("most_improved"); assert m is not None, "Store one name in most_improved."
assert m=="Dan", "Dan gained the most, from 60 to 78. You have %s. Subtract January from March, not the other way around." % m
assert "Ben" in out and "Dan" in out, "Remember to print both answers."` },
      { t: 'Report your findings', text: 'An analysis is only useful when somebody can read it. We save the averages in a file and draw one clear chart. Time goes from left to right, so a line chart fits.', do: 'Save average in a file named report.csv. Then draw a line chart of by_month, with a label on both axes and a title.', hint: 'average.to_csv("report.csv") saves the file. plt.plot(by_month.index, by_month.values, marker="o") draws the line.', sol: s6,
        check: R`import os,sys,pandas as pd
assert os.path.exists("report.csv"), "Save average in a file named report.csv."
r=pd.read_csv("report.csv"); assert len(r)==6, "report.csv should have one row for each of the 6 students, but it has %d." % len(r)
assert "matplotlib.pyplot" in sys.modules, "Import matplotlib.pyplot as plt."
plt=sys.modules["matplotlib.pyplot"]; assert plt.get_fignums() and plt.gcf().axes, "No chart was drawn yet."
ax=plt.gcf().axes[0]; L=[l for l in ax.lines if len(l.get_ydata())==3]
assert L, "Draw a line with one point for each month. Use plt.plot."
assert all(abs(float(x)-float(y))<0.06 for x,y in zip(L[0].get_ydata(),ns["full"].groupby("month")["score"].mean())), "The line should show the values of by_month."
assert ax.get_xlabel().strip() and ax.get_ylabel().strip(), "Label both axes with plt.xlabel and plt.ylabel."
assert ax.get_title().strip(), "Add a title with plt.title."` }
    ],
    pc: { file: 'class_study.py', install: 'python -m pip install pandas matplotlib', q: 'The whole study for your own class. It reads students.csv and scores.csv, tells you about problems in the data, and makes a report.', after: 'The first time, it makes two sample files for you to edit in Excel. Then it saves class_report.csv and class_chart.png in the same folder. Check the first and last date it prints. If the day and month are swapped, change EXCEL_DATES near the top of the program.', ideas: 'Compare the sections in one chart, or add a file with attendance and merge that too. Keep real student data private.', code: R`# Cleans and combines two class files, then makes a report and a chart. The sample students are made up.
from io import StringIO
from pathlib import Path

import matplotlib
matplotlib.use("Agg")  # save the chart as a picture instead of opening a window
import matplotlib.pyplot as plt
import pandas as pd

FOLDER = Path(__file__).parent
PASSING = 75  # compared with the average after it is rounded to one decimal
# Excel often rewrites 2027-01-15 as 1/15/2027. If your computer puts the day first, use "%d/%m/%Y" here.
EXCEL_DATES = "%m/%d/%Y"
STUDENTS = """student_id,name,section
101,Ana,A
102,Ben,A
103,Carla,B
104,Dan,B
"""
SCORES = """student_id,date,score
101,2027-01-15,80
102,2027-01-15,70
103,2027-01-15,92
104,2027-01-15,60
101,2027-02-12,84
102,2027-02-12,68
103,2027-02-12,90
104,2027-02-12,78
"""


def read(name, sample):
    path = FOLDER / name
    needed = sample.splitlines()[0].split(",")
    if not path.exists():
        path.write_text(sample, encoding="utf-8-sig")
        print("Made a sample file:", name)
    try:
        text = path.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError:
        text = path.read_text(encoding="cp1252")  # Excel's ordinary CSV format
    if not text.strip():
        raise SystemExit(f"{name} is empty.")
    divider = ";" if ";" in text.splitlines()[0] else ","  # Excel uses ; on some computers
    table = pd.read_csv(StringIO(text), dtype=str, sep=divider)
    table.columns = table.columns.str.strip().str.lower()
    missing = [c for c in needed if c not in table.columns]
    if missing:
        raise SystemExit(f"{name} needs a column named: {', '.join(missing)}")
    return table[needed].copy()  # leaves out any extra columns


def clean(students, scores):
    for table in (students, scores):
        table["student_id"] = table["student_id"].str.strip()
    students = students.dropna(subset=["student_id"]).copy()
    students["name"] = students["name"].fillna("(no name)").str.strip()
    students["section"] = students["section"].fillna("").str.strip().str.upper()
    twice = students["student_id"].duplicated().sum()
    if twice:
        print("Student ids used more than once, only the first is kept:", twice)
    students = students.drop_duplicates("student_id")

    print("Repeated scores removed:", scores.duplicated().sum())
    scores = scores.drop_duplicates().copy()
    scores["score"] = pd.to_numeric(scores["score"].str.replace(",", "."), errors="coerce")
    typed = scores["date"].astype(str).str.strip()
    scores["date"] = pd.to_datetime(typed, format="%Y-%m-%d", errors="coerce").fillna(
        pd.to_datetime(typed, format=EXCEL_DATES, errors="coerce"))
    bad = scores[["score", "date"]].isna().any(axis=1)
    print("Rows with a missing or wrong score or date:", bad.sum())
    return students, scores[~bad]


def main():
    students, scores = clean(read("students.csv", STUDENTS), read("scores.csv", SCORES))
    full = scores.merge(students, on="student_id", how="left", validate="many_to_one")
    unknown = full["name"].isna()
    if unknown.any():
        print("Scores with an unknown student id:", ", ".join(full.loc[unknown, "student_id"].astype(str).unique()))
    full = full[~unknown].copy()
    if full.empty:
        print("There are no complete rows to report.")
        return

    print("First and last date:", full["date"].min().strftime("%d %B %Y"), "to", full["date"].max().strftime("%d %B %Y"))
    full["month"] = full["date"].dt.strftime("%Y-%m")
    by_month = full.groupby("month")["score"].mean().round(1)
    keys = ["student_id", "name", "section"]  # the id keeps two students with the same name apart
    report = full.pivot_table(index=keys, columns="month", values="score").round(1)
    months = list(report.columns)
    report["average"] = full.groupby(keys)["score"].mean().round(1)
    report["change"] = (report[months[-1]] - report[months[0]]).round(1)
    report["result"] = ["Pass" if a >= PASSING else "Needs help" for a in report["average"]]
    report = report.sort_values("average", ascending=False)

    print()
    print(report.to_string())
    try:
        report.to_csv(FOLDER / "class_report.csv", encoding="utf-8-sig")
    except PermissionError:
        raise SystemExit("class_report.csv is open in another program. Close it, then run this again.")

    plt.plot(by_month.index, by_month.values, marker="o")
    plt.axhline(PASSING, color="black", linestyle="--")
    plt.xlabel("Month")
    plt.ylabel("Average score")
    plt.title(f"Class average by month (passing mark {PASSING})")
    plt.tight_layout()
    plt.savefig(FOLDER / "class_chart.png", dpi=150)
    print("\nSaved class_report.csv and class_chart.png")


if __name__ == "__main__":
    main()
` }
  });
}
