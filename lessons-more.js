// Stage "What Python can do": the lessons about what Python can do (22 to 26 on the map). Same format as lessons.js, plus teach (narration) and project (a file to run on a PC).

/* ---------- WEB ---------- */
{
  const z = [n('zb', 'Browser', 19, 50, 'zone', 34, 88), n('za', 'Your Flask app', 70, 50, 'zone', 56, 88)];
  const app = (a = '', b = '', two = true) => [n('r1', '/', 58, 34, a, 28), n('f1', 'home()', 85, 34, a, 21), ...(two ? [n('r2', '/hello/...', 58, 66, b, 28), n('f2', 'hello()', 85, 66, b, 21)] : [])];
  const L1 = ['a', 72, 34, 75, 34], L2 = ['b', 72, 66, 75, 66];
  LESSONS.push({
    name: 'Web apps', title: 'Web apps answer requests', stage: 'What Python can do',
    intro: 'When you open a web page, your browser sends a request to an address, and a program sends back a response. Flask is a small Python library for writing that program. You connect each address to a function, and whatever the function returns becomes the page.',
    code: 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef home():\n    return "Welcome!"\n\n@app.route("/hello/<name>")\ndef hello(name):\n    return "Hello, " + name + "!"\n\nvisitor = app.test_client()\nprint(visitor.get("/").text)\nprint(visitor.get("/hello/Ana").text)',
    steps: [
      s([1, 2], 'This creates an empty web app. It has no pages yet.', z),
      s([4, 5, 6], 'The route line connects the address / to the function home. The function does not run yet.', [...z, ...app('hot', '', false)], '', [L1]),
      s([8, 9, 10], 'A second route. The part in angle brackets can be any text without a slash, and Flask passes it to the function.', [...z, ...app('', 'hot')], '', [L1, L2]),
      s(13, 'A visitor asks for the address /. Line 12 made a pretend visitor so that we can test without a real browser.', [...z, ...app(), n('q', '/', 19, 34, 'hot')], '', [L1, L2]),
      s([4, 5, 6], 'Flask finds the matching route and calls home().', [...z, ...app('good'), n('q', '/', 19, 34)], '', [L1, L2, ['q', 25, 34, 43, 34]]),
      s(13, 'The returned text travels back to the browser. That is the response.', [...z, ...app(), n('p', 'Welcome!', 19, 60, 'good')], 'Welcome!', [L1, L2]),
      s(14, 'Now the visitor asks for /hello/Ana.', [...z, ...app(), n('q', '/hello/Ana', 19, 34, 'hot')], 'Welcome!', [L1, L2]),
      s([8, 9, 10], 'The second route matches. Flask takes Ana from the address and gives it to the function as name.', [...z, ...app('', 'good'), n('q', '/hello/Ana', 19, 34), n('nm', 'name = "Ana"', 66, 84, 'hot')], 'Welcome!', [L1, L2, ['q', 33, 36, 43, 63]]),
      s(14, 'One function can answer for every name. This is how a site has thousands of pages with little code.', [...z, ...app(), n('p', 'Hello, Ana!', 19, 60, 'good')], 'Welcome!\nHello, Ana!', [L1, L2])
    ],
    notes: [
      ['Pages are written in HTML', 'HTML uses tags to mark headings, paragraphs and links. A function can return HTML, and the browser draws it.', 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef home():\n    return "<h1>My school</h1><p>Open today</p>"'],
      ['Numbers in an address', 'Write int in the route to receive a whole number instead of text. It accepts only digits, so /square/-3 is not found. The function must return text, so convert the result.', 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/square/<int:n>")\ndef square(n):\n    return str(n * n)\n\nprint(app.test_client().get("/square/9").text)'],
      ['Never trust text from a visitor', 'A visitor can type HTML or a script into an address. In a real page, put escape() around such text, so the browser shows it and does not run it. The small examples here leave it out to stay short.', 'from flask import Flask\nfrom markupsafe import escape\napp = Flask(__name__)\n\n@app.route("/hi/<name>")\ndef hi(name):\n    return "Hi " + escape(name)\n\nprint(app.test_client().get("/hi/<b>Ana").text)'],
      ['Flask or Django?', 'Flask is small and good for learning. Django is larger and includes logins, an admin page and database tools. Install Flask once on your computer. The server that starts with app.run() is for testing only, not for a public website.', '# in a terminal:\n# python -m pip install flask']
    ],
    mistake: ['from flask import Flask\napp = Flask(__name__)\n\n@app.route("/age")\ndef age():\n    return 20', 'A page function usually returns text, a dictionary or a list. Returning a plain number gives the visitor an error page. Write return str(20).'],
    teach: { open: 'Think of a restaurant. You ask for a dish from the menu, the kitchen prepares it, and a waiter brings it to you. A web app is the kitchen. The address is your order.',
      ask: { 5: 'home returns the text Welcome. Where does that text go next?', 7: 'There are two routes. Which one matches this address?' },
      close: 'Remember the path. A request comes in, the route picks a function, and the function returns the page.' },
    qs: [
      { t: 'mc', q: 'What does a route do?', o: ['Makes the page load faster', 'Connects an address to a function', 'Saves the page to a file', 'Checks the password'], a: 1, why: 'The route tells Flask which function should answer a certain address.' },
      { t: 'out', q: 'What does this print?', code: 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/bye/<name>")\ndef bye(name):\n    return "Bye " + name\n\nprint(app.test_client().get("/bye/Ben").text)', a: 'Bye Ben', why: 'Ben is taken from the address and passed to the function as name.' },
      { t: 'mc', q: 'A visitor opens an address that has no route. What do they get?', o: ['The home page', 'A blank page', 'Error 404, page not found', 'The last page they saw'], a: 2, why: '404 is the standard code for an address that does not exist.' },
      { t: 'order', q: 'Build an app with one page, then show that page.', lines: ['from flask import Flask', 'app = Flask(__name__)', '@app.route("/")', 'def home():', '    return "Hi"', 'print(app.test_client().get("/").text)'], exp: 'Hi', why: 'Import, create the app, add the route directly above its function, and then ask for the page.' }
    ],
    task: { q: 'Add a page at /double/ followed by a number. It should answer with twice that number. For example, /double/7 should show 14.', start: 'from flask import Flask\napp = Flask(__name__)\n\n# add your route and function here\n\n\nprint(app.test_client().get("/double/7").text)', hint: 'The route is "/double/<int:n>". Return str(n * 2).', sol: 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/double/<int:n>")\ndef double(n):\n    return str(n * 2)\n\nprint(app.test_client().get("/double/7").text)', check: 'c=ns["app"].test_client()\nr=c.get("/double/7")\nassert r.status_code!=404, "There is no page at /double/7 yet. Check the route."\nassert r.status_code==200, "The page exists but causes an error. Did you return text with str()?"\nassert r.text.strip()=="14", "/double/7 should show 14, but it shows %r." % r.text\nassert c.get("/double/50").text.strip()=="100", "/double/50 should show 100. Use the number from the address."' },
    project: { file: 'grade_site.py', q: 'A small website where you type scores into a form and it shows the average and the result.', install: 'python -m pip install flask', after: 'Then open http://127.0.0.1:5000 in your browser. Only your own computer can see it. Press Ctrl + C in the terminal to stop it.',
      code: `from flask import Flask, render_template_string, request

app = Flask(__name__)

PAGE = """
<!doctype html>
<title>Grade calculator</title>
<body style="font-family: sans-serif; max-width: 30em; margin: 3em auto">
<h1>Grade calculator</h1>
<form method="post">
  <label>Scores, separated by commas<br>
  <input name="scores" value="{{ scores }}" placeholder="80, 92, 75"></label>
  <button>Calculate</button>
</form>
<h2>{{ message }}</h2>
</body>
"""


def grade(text):
    """Turn '80, 90' into a message with the average."""
    try:
        numbers = [float(part) for part in text.split(",")]
    except ValueError:
        return "Please type numbers separated by commas."
    average = sum(numbers) / len(numbers)
    result = "Passed" if average >= 75 else "Needs more work"
    return f"Average: {average:.1f}. {result}"


@app.route("/", methods=["GET", "POST"])
def home():
    scores = request.form.get("scores", "")
    message = grade(scores) if scores else ""
    return render_template_string(PAGE, scores=scores, message=message)


if __name__ == "__main__":
    app.run()
`, ideas: 'Change the pass mark, or show the highest and lowest score too.' }
  });
}

/* ---------- FINANCE ---------- */
{
  const X = i => 17 + i * 22, H = v => v * 0.045, T = v => 84 - H(v), B = [1000, 1100, 1210, 1331], names = ['start', 'year 1', 'year 2', 'year 3'];
  const bars = (k, part) => B.slice(0, k + 1).flatMap((v, i) => { const old = i ? B[i - 1] : v; return [n('b' + i, '', X(i), 84, 'bar', 15, H(old)), ...(i ? [n('i' + i, '', X(i), T(old), 'bar ' + (i === k && part ? 'hot' : 'gain'), 15, Math.max(H(v - old), 1))] : []), n('n' + i, names[i], X(i), 91, 'lab'), n('v' + i, i === k && part ? `+${v - old}` : v, X(i), T(v) - 5, 'lab')] });
  const steps = [s(1, 'You start with 1000. The bar shows the balance.', bars(0))];
  [1, 2, 3].forEach(y => {
    steps.push(s([2, 3], `Year ${y}. The interest is 10 percent of the current balance: ${B[y] - B[y - 1]}.`, bars(y, true), B.slice(1, y).map((v, i) => `${i + 1} ${v}`).join('\n')));
    steps.push(s([4, 5], ['', 'The interest is added to the balance, so it is now 1100.', 'The balance is 1210. This time the interest was 110, because last year\'s interest earned interest too.', 'After three years there is 1331, not 1300. The extra 31 is interest on interest. This is called compound growth.'][y], bars(y), B.slice(1, y + 1).map((v, i) => `${i + 1} ${v}`).join('\n')));
  });
  LESSONS.push({
    name: 'Finance', title: 'Money grows step by step', stage: 'What Python can do',
    intro: 'Budgets, savings and loans are calculations repeated over time, which makes them perfect for a loop. This lesson follows savings that earn interest, using easy sample numbers. It teaches the calculation and is not advice about what to do with your money.',
    code: 'balance = 1000\nfor year in range(1, 4):\n    interest = balance * 0.10\n    balance = balance + interest\n    print(year, round(balance))', steps,
    notes: [
      ['Percentages in code', 'Divide by 100, so 10 percent is 0.10. To find a percentage change, divide the difference by the old value.', 'old = 200\nnew = 250\nprint((new - old) / old * 100)'],
      ['Show money neatly', 'In an f-string, a comma adds thousands separators and .2f keeps two decimals.', 'amount = 1234567.5\nprint(f"{amount:,.2f}")'],
      ['Exact cents', 'Computers store most decimals approximately. For real accounts, use Decimal and write the numbers as text.', 'from decimal import Decimal\nprint(0.1 + 0.2)\nprint(Decimal("0.1") + Decimal("0.2"))']
    ],
    mistake: ['price = 500\nprint(price * 20)', 'To take 20 percent of 500, multiply by 0.20. Multiplying by 20 gives 10000 instead of 100.'],
    teach: { open: 'Imagine a snowball rolling down a hill. The bigger it gets, the more snow it collects on each turn. Savings with interest grow in the same way, and so do debts.',
      ask: { 3: 'In year one the interest was 100. Will it be 100 again in year two, or more?' },
      close: 'Keep the balance in a variable, change it once for each period, and let the loop do the waiting for you.' },
    qs: [
      { t: 'mc', q: 'You save 1000 at 10 percent compound interest each year. Why do you have more than 1200 after two years?', o: ['The rate goes up every year', 'The second year also pays interest on the first year\'s interest', 'Python rounds the number up', 'The bank adds a bonus'], a: 1, why: 'In year two, the 10 percent is taken from 1100, not from 1000.' },
      { t: 'out', q: 'What does this print?', code: 'amount = 12500\nprint(f"{amount:,}")', a: '12,500', why: 'The comma in the f-string adds a thousands separator.' },
      { t: 'fill', q: 'Fill the blank to calculate 15 percent of the price, so this prints 30.', code: 'price = 200\nprint(round(price * ___))', a: ['0.15', '.15', '15/100', '15 / 100'], exp: '30', why: '15 percent is 15 divided by 100, which is 0.15.' },
      { t: 'order', q: 'Build a program that prints the money left after all expenses.', lines: ['money = 1000', 'for cost in [300, 150]:', '    money -= cost', 'print(money)'], exp: '550', why: 'Start with the full amount, subtract inside the loop, and print after it.' }
    ],
    task: { q: 'You have 5000 saved. Each month you add 1000, and then the whole balance grows by 1 percent. Use a while loop to count how many months it takes to reach at least 20000. Store the count in months and print it.', start: 'balance = 5000\nmonths = 0\n\n\nprint(months)', hint: 'while balance < 20000: add 1000, multiply by 1.01, then add 1 to months.', sol: 'balance = 5000\nmonths = 0\nwhile balance < 20000:\n    balance = balance + 1000\n    balance = balance * 1.01\n    months += 1\nprint(months)', check: 'b=5000;m=0\nwhile b<20000:\n    b=(b+1000)*1.01;m+=1\nassert ns.get("months")==m, "months should be %d, but it is %r. Add the 1000 first, then the 1 percent." % (m, ns.get("months"))\nassert str(m) in out, "Remember to print months."\nimport ast\nassert any(isinstance(x,(ast.For,ast.While)) for x in ast.walk(ast.parse(src))), "Use a loop to work it out."' }
  });
}

/* ---------- DESKTOP ---------- */
{
  const W = n('zw', 'My window', 32, 50, 'zone', 56, 84), lab = (v, c = '') => n('lb', v, 32, 40, c, 18), btn = (c = '') => n('bt', 'Add', 32, 70, c, 24);
  const cnt = (v, c = '') => [n('cl', 'count', 81, 16, 'lab'), n('cv', v, 81, 29, c, 16)], fn = (c = '') => n('fn', 'add()', 81, 54, c, 22), wait = (c = '') => n('wt', 'waiting', 81, 82, c, 28);
  LESSONS.push({
    name: 'Desktop apps', title: 'Desktop apps wait for you', stage: 'What Python can do',
    intro: 'A program with windows and buttons works differently from the ones you have written so far. It does not run from top to bottom and end. It sets up a window, then waits, and runs a function each time you click something. Tkinter comes with Python on Windows, so there is nothing to install.',
    code: 'import tkinter as tk\ncount = 0\ndef add():\n    global count\n    count += 1\n    label.config(text=count)\nwindow = tk.Tk()\nlabel = tk.Label(window, text=0)\nlabel.pack()\nbutton = tk.Button(window, text="Add", command=add)\nbutton.pack()\nwindow.mainloop()',
    noRun: true,
    steps: [
      s([2, 3], 'count starts at 0, and Python remembers the function add for later.', [...cnt(0, 'hot'), fn('hot')]),
      s(7, 'Tk() creates an empty window.', [W, ...cnt(0), fn()]),
      s([8, 9], 'A Label shows text. pack() places it in the window.', [W, lab(0, 'hot'), ...cnt(0), fn()]),
      s([10, 11], 'A Button is connected to add with command. The function still does not run.', [W, lab(0), btn('hot'), ...cnt(0), fn()], '', [['c', 44, 68, 70, 56]]),
      s(12, 'mainloop() starts the waiting. The program stays here until something happens.', [W, lab(0), btn(), ...cnt(0), fn(), wait('hot')], '', [['c', 44, 68, 70, 56]]),
      s([3, 4, 5], 'You click the button. This is called an event. Tkinter calls add, and count becomes 1.', [W, lab(0), btn('good'), ...cnt(1, 'hot'), fn('good')], '', [['c', 44, 68, 70, 56, 'hotline']]),
      s(6, 'The label does not follow count by itself. This line puts the new value on the screen.', [W, lab(1, 'good'), btn(), ...cnt(1), fn('good')], '', [['c', 44, 68, 70, 56], ['u', 70, 52, 41, 41, 'hotline']]),
      s(12, 'add is finished, so the program goes back to waiting for the next click.', [W, lab(1), btn(), ...cnt(1), fn(), wait('hot')], '', [['c', 44, 68, 70, 56]])
    ],
    notes: [
      ['Common parts of a window', 'Label shows text, Entry is a box to type in, Button runs a function, and Listbox shows a list to choose from. These parts are called widgets. The tkinter.ttk module has newer versions that look more modern.', '# name = tk.Entry(window)\n# name.pack()\n# name.get()   reads what was typed'],
      ['Keep the thinking separate', 'Put calculations in ordinary functions that know nothing about the window. They are easier to test and reuse.', 'def total(price, qty):\n    return price * qty\n\nprint(total(25, 4))'],
      ['Share your app', 'PyInstaller can turn your program into an .exe file for people who do not have Python.', '# in a terminal:\n# python -m pip install pyinstaller\n# python -m PyInstaller --onefile --windowed app.py']
    ],
    mistake: ['button = tk.Button(window, text="Add", command=add())', 'The brackets call add immediately, before anyone clicks. Give the button only the name: command=add.'],
    teach: { open: 'A shopkeeper opens the shop, and then waits. Nothing happens until a customer walks in. A desktop app is that shopkeeper. Its customers are your clicks.',
      ask: { 5: 'The program is waiting. What will happen inside when you click Add?', 6: 'count is now 1, but look at the window. Why does it still show 0?' },
      close: 'Build the window, connect each button to a function, and start the main loop. After that, your app simply reacts.' },
    qs: [
      { t: 'mc', q: 'What does mainloop() do?', o: ['Closes the window', 'Repeats your code ten times', 'Waits for events such as clicks', 'Creates the button'], a: 2, why: 'It keeps the window open and calls your functions when something happens.' },
      { t: 'mc', q: 'Which line connects a button correctly to the function save?', o: ['tk.Button(window, text="Save", command=save())', 'tk.Button(window, text="Save", command=save)', 'tk.Button(window, text="Save", command="save")', 'tk.Button(window, text=save)'], a: 1, why: 'Give the function itself, without brackets. Tkinter adds the call when somebody clicks.' },
      { t: 'mc', q: 'You need a box where the user can type a name. Which widget do you use?', o: ['Label', 'Button', 'Listbox', 'Entry'], a: 3, why: 'Entry is a one-line box for typing. entry.get() reads the text.' },
      { t: 'order', q: 'Put the lines in order to open a window with one message.', lines: ['import tkinter as tk', 'window = tk.Tk()', 'label = tk.Label(window, text="Hello")', 'label.pack()', 'window.mainloop()'], noRun: 1, why: 'Import, create the window, create the label, place it, and start waiting last.' }
    ],
    task: { q: 'Write the thinking part of a temperature app. convert(text) receives what the user typed in Celsius. It should return the Fahrenheit value as text with one decimal, such as "77.0". If the text is not a number, it should return "Please type a number".', start: 'def convert(text):\n    # your code here\n    pass\n\nprint(convert("25"))\nprint(convert("hot"))', hint: 'Use try with float(text), then return f"{c * 9 / 5 + 32:.1f}". Catch ValueError.', sol: 'def convert(text):\n    try:\n        c = float(text)\n    except ValueError:\n        return "Please type a number"\n    return f"{c * 9 / 5 + 32:.1f}"\n\nprint(convert("25"))\nprint(convert("hot"))', check: 'f=ns["convert"]\nassert f("25")=="77.0", "convert(\\"25\\") should return the text 77.0, but it returned %r." % (f("25"),)\nassert f("0")=="32.0", "convert(\\"0\\") should return 32.0."\nassert f("36.6")=="97.9", "convert(\\"36.6\\") should return 97.9. Use float() so decimals work."\nfor bad in ["hot",""]:\n    assert f(bad)=="Please type a number", "For %r it should return: Please type a number" % bad' },
    project: { file: 'inventory_app.py', q: 'A window that keeps a list of items and quantities. It saves them to a file, so they are still there next time.', after: 'A window opens. The items are saved in inventory.json, in the folder where the program is.',
      code: `import json
import tkinter as tk
from pathlib import Path
from tkinter import messagebox

FILE = Path(__file__).with_name("inventory.json")


def load():
    """Read the saved items, or start with none."""
    return json.loads(FILE.read_text(encoding="utf-8")) if FILE.exists() else {}


def add_item(items, name, qty_text):
    """Add a quantity to an item. Returns an error message, or "" if all is well."""
    name = name.strip().title()
    if not name:
        return "Please type an item name."
    try:
        qty = int(qty_text)
    except ValueError:
        return "The quantity must be a whole number."
    if items.get(name, 0) + qty < 0:
        return f"There are only {items.get(name, 0)} of {name}."
    items[name] = items.get(name, 0) + qty
    return ""


class App:
    def __init__(self, window):
        self.items = load()
        window.title("Inventory")
        window.geometry("360x420")
        tk.Label(window, text="Item").pack(pady=(12, 0))
        self.name = tk.Entry(window)
        self.name.pack()
        tk.Label(window, text="Quantity (use -1 to take one away)").pack(pady=(8, 0))
        self.qty = tk.Entry(window)
        self.qty.pack()
        tk.Button(window, text="Save item", command=self.save).pack(pady=10)
        self.box = tk.Listbox(window, font=("Consolas", 12))
        self.box.pack(fill="both", expand=True, padx=12)
        tk.Button(window, text="Delete selected", command=self.delete).pack(pady=10)
        self.show()

    def show(self):
        self.box.delete(0, "end")
        for name in sorted(self.items):
            self.box.insert("end", f"{name:<20}{self.items[name]:>6}")

    def store(self):
        FILE.write_text(json.dumps(self.items, indent=2), encoding="utf-8")
        self.show()

    def save(self):
        problem = add_item(self.items, self.name.get(), self.qty.get())
        if problem:
            messagebox.showwarning("Check your input", problem)
            return
        self.name.delete(0, "end")
        self.qty.delete(0, "end")
        self.store()

    def delete(self):
        chosen = self.box.curselection()
        if chosen:
            name = sorted(self.items)[chosen[0]]
            if messagebox.askyesno("Delete", f"Delete {name}?"):
                del self.items[name]
                self.store()


if __name__ == "__main__":
    window = tk.Tk()
    App(window)
    window.mainloop()
`, ideas: 'Add a room name to each item, or a label that shows the total number of items.' }
  });
}

/* ---------- BUSINESS ---------- */
{
  const X = [14, 38, 62, 86], Y = [16, 38, 60], D = [['Item', 'Qty', 'Price', 'Total'], ['Pen', 10, 12, 120], ['Bag', 2, 450, 900]];
  const G = (rows, tot = 0, hot = () => '') => D.slice(0, rows).flatMap((r, i) => r.map((v, j) => i && j === 3 && i > tot ? null : n(`c${i}${j}`, v, X[j], Y[i], hot(i, j) || (i ? '' : 'dimhead'), 21)).filter(Boolean));
  LESSONS.push({
    name: 'Business apps', title: 'Let Python do the paperwork', stage: 'What Python can do',
    intro: 'Offices run on spreadsheets, invoices and reports that somebody makes again and again. The openpyxl library lets Python create and read real Excel files, so a report that took an hour can take a second.',
    code: 'from openpyxl import Workbook\nbook = Workbook()\nsheet = book.active\nsheet.append(["Item", "Qty", "Price", "Total"])\nsheet.append(["Pen", 10, 12])\nsheet.append(["Bag", 2, 450])\nfor r in [2, 3]:\n    qty = sheet.cell(r, 2).value\n    price = sheet.cell(r, 3).value\n    sheet.cell(r, 4).value = qty * price\nbook.save("invoice.xlsx")\nprint("Saved")',
    steps: [
      s([2, 3], 'Workbook() creates an empty Excel file in memory. sheet is its first page.', [n('e', 'empty sheet', 50, 38, 'lab')]),
      s(4, 'append() writes one row. The first row holds the headings.', G(1, 0, () => 'hot')),
      s([5, 6], 'Two more rows. The Total column is still empty.', G(3, 0, i => i ? 'hot' : '')),
      s([7, 8, 9], 'The loop begins at row 2, because row 1 has the headings. It reads the quantity and the price.', G(3, 0, (i, j) => i === 1 && (j === 1 || j === 2) ? 'hot' : '')),
      s(10, '10 times 12 is 120. Python writes it in column 4 of the same row.', G(3, 1, (i, j) => i === 1 && j === 3 ? 'good' : '')),
      s([8, 9, 10], 'Row 3 is next: 2 times 450 is 900. With 500 rows, the loop would be the same.', G(3, 2, (i, j) => i === 2 ? (j === 3 ? 'good' : j ? 'hot' : '') : '')),
      s([11, 12], 'save() writes a real Excel file that anyone can open. If a file with that name exists, it is replaced without a warning.', [...G(3, 2), n('f', 'invoice.xlsx', 50, 86, 'good')], 'Saved')
    ],
    notes: [
      ['Open an existing file', 'load_workbook reads a file from your folder. iter_rows gives you the rows one at a time. openpyxl does not keep everything, for example drawn shapes, so save changes under a new name.', 'from openpyxl import Workbook, load_workbook\nbook = Workbook()\nbook.active.append(["Ana", 90])\nbook.save("marks.xlsx")\n\nsheet = load_workbook("marks.xlsx").active\nfor row in sheet.iter_rows(values_only=True):\n    print(row)'],
      ['openpyxl or pandas?', 'Use pandas to analyse a table, with pd.read_excel and df.to_excel. Use openpyxl when you care about single cells, formulas or the look of the sheet.', 'from openpyxl import Workbook\nfrom openpyxl.styles import Font\nsheet = Workbook().active\nsheet["A1"] = "Report"\nsheet["A1"].font = Font(bold=True)\nprint(sheet["A1"].value)'],
      ['Rules become if statements', 'Discounts, late fees and low-stock warnings are decisions. Put each rule in its own function.', 'def discount(total):\n    if total >= 1000:\n        return total * 0.05\n    return 0\n\nprint(discount(2000))']
    ],
    mistake: ['from openpyxl import Workbook\nsheet = Workbook().active\nsheet.cell(0, 1).value = "Item"', 'Rows and columns in Excel are counted from 1, not from 0. This stops with a ValueError. Python lists start at 0, but spreadsheets do not.'],
    teach: { open: 'Picture a new assistant who never gets bored, never skips a row, and works all night. You explain the job once. That is what Python can be for an office.',
      ask: { 4: 'The quantity is 10 and the price is 12. What will Python write in the total cell?' },
      close: 'Create or open a workbook, loop over the rows, write your results, and save. Always practise on a copy of an important file.' },
    qs: [
      { t: 'mc', q: 'In openpyxl, which cell is sheet.cell(2, 3)?', o: ['Row 3, column 2', 'Row 2, column 3', 'Row 1, column 2', 'The cell with the value 23'], a: 1, why: 'The row comes first, then the column, and both start at 1. This is cell C2 in Excel.' },
      { t: 'out', q: 'What does this print?', code: 'from openpyxl import Workbook\nsheet = Workbook().active\nsheet.append(["Item", "Qty"])\nsheet.append(["Pen", 10])\nprint(sheet["B2"].value)', a: '10', why: 'B is the second column and 2 is the second row.' },
      { t: 'mc', q: 'You are going to run a new script on the only copy of an important Excel file. What should you do first?', o: ['Close your eyes', 'Make a backup copy', 'Delete the old rows', 'Run it twice'], a: 1, why: 'A mistake in a script can change every row in a second. Test on a copy.' },
      { t: 'fill', q: 'Fill the blank to write one row at the bottom of the sheet, so this prints 1.', code: 'from openpyxl import Workbook\nsheet = Workbook().active\nsheet.___(["Bag", 450])\nprint(sheet.max_row)', a: ['append'], exp: '1', why: 'append() adds one row after the last used row.' }
    ],
    task: { q: 'Find the products that need to be ordered. Put the names of all items with a quantity below 10 in a list named low, and print it. Then save the names in a new Excel file named reorder.xlsx, one name in each row.', start: 'from openpyxl import Workbook\nstock = [["Pen", 4], ["Bag", 25], ["Glue", 7], ["Book", 12]]\nlow = []\n\n', hint: 'Loop with: for name, qty in stock. For the file, call sheet.append([name]) for each name and then book.save("reorder.xlsx").', sol: 'from openpyxl import Workbook\nstock = [["Pen", 4], ["Bag", 25], ["Glue", 7], ["Book", 12]]\nlow = []\nfor name, qty in stock:\n    if qty < 10:\n        low.append(name)\nprint(low)\n\nbook = Workbook()\nsheet = book.active\nfor name in low:\n    sheet.append([name])\nbook.save("reorder.xlsx")', check: 'import os\nassert list(ns.get("low",[]))==["Pen","Glue"], "low should be [\'Pen\', \'Glue\'], but it is %r." % (ns.get("low"),)\nassert "Glue" in out, "Print the list."\nassert os.path.exists("reorder.xlsx"), "The list is right. Now save the names in reorder.xlsx."\nfrom openpyxl import load_workbook\nv=[r[0] for r in load_workbook("reorder.xlsx").active.iter_rows(values_only=True) if r and r[0]]\nassert [x for x in v if x in ("Pen","Glue","Bag","Book")]==["Pen","Glue"], "reorder.xlsx should have Pen and Glue, one in each row. It has %r." % v' }
  });
}

/* ---------- SCRIPTING ---------- */
{
  const z = (j, t) => [n('zd', 'downloads', 22, 50, 'zone', 40, 88), ...(j ? [n('zj', 'jpg', 73, 29, 'zone', 46, 46)] : []), ...(t ? [n('zt', 'txt', 73, 77, 'zone', 46, 34)] : [])];
  const f = (a, b, c) => [n('f1', 'cat.jpg', ...a), n('f2', 'list.txt', ...b), n('f3', 'trip.jpg', ...c)], A = [22, 32], B = [22, 54], Cc = [22, 76], A2 = [73, 25], C2 = [73, 41], B2 = [73, 79];
  LESSONS.push({
    name: 'Scripts', title: 'Small scripts save hours', stage: 'What Python can do',
    intro: 'A script is a short program that does one chore: sorting files, renaming photos, making a backup. The pathlib module comes with Python and gives you simple tools for files and folders. This one tidies a downloads folder by file type.',
    code: 'from pathlib import Path\nfolder = Path("downloads")\nfor file in sorted(folder.glob("*.*")):\n    kind = file.suffix[1:]\n    (folder / kind).mkdir(exist_ok=True)\n    file.rename(folder / kind / file.name)\n    print(file.name, "to", kind)',
    pre: 'from pathlib import Path as _P\n_P("downloads").mkdir()\nfor _x in ["cat.jpg","list.txt","trip.jpg"]: (_P("downloads")/_x).write_text("x")\n',
    steps: [
      s(2, 'Path points to a folder. It holds three files of different types.', [...z(), ...f(A, B, Cc)]),
      s(3, 'glob() finds every name with a dot in it, and the loop takes them one at a time. First: cat.jpg.', [...z(), ...f([...A, 'hot'], B, Cc)]),
      s([4, 5], 'The suffix is .jpg. Cutting off the dot leaves jpg, and mkdir makes a folder with that name.', [...z(1), ...f([...A, 'hot'], B, Cc)]),
      s([6, 7], 'rename() with a new location moves the file into its folder.', [...z(1), ...f([...A2, 'good'], B, Cc)], 'cat.jpg to jpg'),
      s([3, 4, 5, 6, 7], 'list.txt needs a txt folder. Python creates it and moves the file.', [...z(1, 1), ...f(A2, [...B2, 'good'], Cc)], 'cat.jpg to jpg\nlist.txt to txt'),
      s([3, 4, 5, 6, 7], 'trip.jpg goes to the jpg folder. It already exists, and exist_ok=True tells Python that this is fine.', [...z(1, 1), ...f(A2, B2, [...C2, 'good'])], 'cat.jpg to jpg\nlist.txt to txt\ntrip.jpg to jpg')
    ],
    notes: [
      ['Do a rehearsal first', 'Print what the script would do before you let it move or rename anything. If the new name already exists, Windows stops with an error, but Mac and Linux replace the old file silently. Remove the # only when the list looks right.', 'files = ["a.txt", "b.txt"]\nfor name in files:\n    print("would rename", name)\n    # the real rename goes here'],
      ['Number file names', 'In an f-string, :03 fills the number with zeros up to three digits, so files sort correctly.', 'for i in range(9, 12):\n    print(f"photo_{i:03}.jpg")'],
      ['Copy and schedule', 'shutil copies files and whole folders. Windows Task Scheduler can run a script every day.', 'import shutil\nfrom pathlib import Path\nPath("notes.txt").write_text("hello")\nshutil.copy("notes.txt", "notes_backup.txt")\nprint(Path("notes_backup.txt").read_text())']
    ],
    mistake: ['folder = "C:\\new\\table"\nprint(folder)', 'In a normal string, \\n means a new line and \\t means a tab, so this path breaks. Use forward slashes, as in "C:/new/table", or put r before the quotes.'],
    teach: { open: 'Is your downloads folder a mess? You could tidy it by hand, dragging one file at a time. Or you could explain the job once, in seven lines, and never do it again.',
      ask: { 3: 'The jpg folder is ready. What should happen to cat dot jpeg now?', 5: 'The last file is another photo. Does Python need to make a new folder for it?' },
      close: 'Find the files, decide what to do with each one, and rehearse before you change anything. This is the kind of Python you can use today.' },
    qs: [
      { t: 'mc', q: 'What is the safest first test of a script that renames 500 files?', o: ['Run it on all 500 at once', 'Only print the new names', 'Delete the originals first', 'Rename them by hand'], a: 1, why: 'Printing shows any mistake while your files are still untouched.' },
      { t: 'out', q: 'What does this print?', code: 'from pathlib import Path\nfile = Path("reports/june.xlsx")\nprint(file.name)', a: 'june.xlsx', why: 'name is the last part of the path, without the folders.' },
      { t: 'mc', q: 'What does folder.glob("*.pdf") find?', o: ['Every file', 'A file named *.pdf', 'All names that end in .pdf', 'All folders'], a: 2, why: 'The star stands for any characters, so this matches every PDF in the folder.' },
      { t: 'order', q: 'Build a program that writes a file and then prints its text.', lines: ['from pathlib import Path', 'note = Path("todo.txt")', 'note.write_text("Buy milk")', 'print(note.read_text())'], exp: 'Buy milk', why: 'A file must be written before it can be read.' }
    ],
    task: { q: 'The code creates a folder with three photos. Rename them in alphabetical order to photo_001.jpg, photo_002.jpg and photo_003.jpg.', start: 'from pathlib import Path\nfolder = Path("photos")\nfolder.mkdir(exist_ok=True)\nfor name in ["beach.jpg", "cat.jpg", "dog.jpg"]:\n    (folder / name).write_text(name)\n\n# rename the files here\n\n\nfor file in sorted(folder.iterdir()):\n    print(file.name)', hint: 'for i, file in enumerate(sorted(folder.glob("*.jpg")), start=1): then file.rename(folder / f"photo_{i:03}.jpg")', sol: 'from pathlib import Path\nfolder = Path("photos")\nfolder.mkdir(exist_ok=True)\nfor name in ["beach.jpg", "cat.jpg", "dog.jpg"]:\n    (folder / name).write_text(name)\n\nfor i, file in enumerate(sorted(folder.glob("*.jpg")), start=1):\n    file.rename(folder / f"photo_{i:03}.jpg")\n\nfor file in sorted(folder.iterdir()):\n    print(file.name)', check: 'from pathlib import Path\nd=Path("photos")\nnames=sorted(p.name for p in d.iterdir())\nassert names==["photo_001.jpg","photo_002.jpg","photo_003.jpg"], "The folder should have photo_001.jpg to photo_003.jpg. It has: %s." % ", ".join(names)\nassert (d/"photo_001.jpg").read_text()=="beach.jpg", "photo_001.jpg should be the beach photo. Sort the files before you number them."' }
  });
}

/* ---------- LEARN MORE ---------- */
// Official pages for each lesson, in lesson order. The lessons were compared with them in December 2026.
const PYDOC = 'https://docs.python.org/3/';
const LEARN = [
  [['Python tutorial: an informal introduction', PYDOC + 'tutorial/introduction.html']],
  [['Python tutorial: numbers and text', PYDOC + 'tutorial/introduction.html#using-python-as-a-calculator'], ['Built-in functions: input, int, str and more', PYDOC + 'library/functions.html']],
  [['Python tutorial: text', PYDOC + 'tutorial/introduction.html#text'], ['All string methods', PYDOC + 'library/stdtypes.html#string-methods']],
  [['Python tutorial: if statements', PYDOC + 'tutorial/controlflow.html#if-statements'], ['W3Schools: match', 'https://www.w3schools.com/python/python_match.asp']],
  [['Python tutorial: for loops', PYDOC + 'tutorial/controlflow.html#for-statements'], ['Python tutorial: range()', PYDOC + 'tutorial/controlflow.html#the-range-function']],
  [['Python tutorial: more on lists', PYDOC + 'tutorial/datastructures.html#more-on-lists']],
  [['Python tutorial: dictionaries', PYDOC + 'tutorial/datastructures.html#dictionaries']],
  [['Python tutorial: defining functions', PYDOC + 'tutorial/controlflow.html#defining-functions'], ['W3Schools: *args and **kwargs', 'https://www.w3schools.com/python/python_args_kwargs.asp'], ['W3Schools: lambda', 'https://www.w3schools.com/python/python_lambda.asp']],
  [['Python tutorial: errors and exceptions', PYDOC + 'tutorial/errors.html'], ['Python tutorial: reading and writing files', PYDOC + 'tutorial/inputoutput.html#reading-and-writing-files']],
  [['NumPy: the absolute basics for beginners', 'https://numpy.org/doc/stable/user/absolute_beginners.html']],
  [['10 minutes to pandas', 'https://pandas.pydata.org/docs/user_guide/10min.html'], ['pandas: selecting data', 'https://pandas.pydata.org/docs/user_guide/indexing.html']],
  [['pandas: working with missing data', 'https://pandas.pydata.org/docs/user_guide/missing_data.html'], ['pandas: group by', 'https://pandas.pydata.org/docs/user_guide/groupby.html']],
  [['Matplotlib: pyplot tutorial', 'https://matplotlib.org/stable/tutorials/pyplot.html'], ['NumPy: median', 'https://numpy.org/doc/stable/reference/generated/numpy.median.html'], ['NumPy: standard deviation', 'https://numpy.org/doc/stable/reference/generated/numpy.std.html']],
  [['scikit-learn: getting started', 'https://scikit-learn.org/stable/getting_started.html'], ['scikit-learn: testing a model fairly', 'https://scikit-learn.org/stable/modules/cross_validation.html']],
  [['Flask: quickstart', 'https://flask.palletsprojects.com/en/stable/quickstart/'], ['Flask: putting a site online', 'https://flask.palletsprojects.com/en/stable/deploying/']],
  [['Python: exact decimal numbers', PYDOC + 'library/decimal.html'], ['Python tutorial: why 0.1 + 0.2 is not exactly 0.3', PYDOC + 'tutorial/floatingpoint.html']],
  [['Python: tkinter', PYDOC + 'library/tkinter.html'], ['PyInstaller manual', 'https://pyinstaller.org/en/stable/']],
  [['openpyxl: tutorial', 'https://openpyxl.readthedocs.io/en/stable/tutorial.html']],
  [['Python: pathlib', PYDOC + 'library/pathlib.html'], ['Python: copying files with shutil', PYDOC + 'library/shutil.html']]
];
