// Step-by-step tutorials for the ideas on the page "What you can build next". Same format as projects.js.
// idea: true keeps them off the course map; they are shown on #/next instead.

/* ---------- EXPENSE TRACKER ---------- */
{
  const add = R`expenses = []

def add(amount, category):
    expenses.append({"amount": amount, "category": category})
`, totals = R`
def totals():
    result = {}
    for item in expenses:
        name = item["category"]
        result[name] = result.get(name, 0) + item["amount"]
    return result
`, read = R`
def read_amount(text):
    try:
        amount = float(text)
    except ValueError:
        return None
    if amount <= 0:
        return None
    return amount
`, files = R`
def save():
    with open("expenses.json", "w") as file:
        json.dump(expenses, file)

def load():
    try:
        with open("expenses.json") as file:
            return json.load(file)
    except FileNotFoundError:
        return []
`, report = R`
def report():
    if not expenses:
        print("No expenses yet.")
        return
    result = totals()
    everything = sum(result.values())
    for name in sorted(result, key=result.get, reverse=True):
        share = result[name] / everything * 100
        print(f"{name}: {result[name]:.2f} ({share:.0f}%)")
`, use = R`
add(120, "Food")
add(50, "Transport")
add(80, "Food")
`;
  const s1 = add + use + R`for item in expenses:
    print(item["category"], item["amount"])
`, s2 = add + totals + use + 'print(totals())\n',
    s3 = add + totals + read + use + R`print(read_amount("12.50"))
print(read_amount("lunch"))
print(totals())
`, s4 = 'import json\n\n' + add + totals + read + files + use + R`save()
print(load())
`, s5 = 'import json\n\n' + add + totals + read + files + report + use + R`save()
report()
`;
  const L = (c = []) => ['Food 120', 'Bus 50', 'Food 80'].map((t, i) => n('e' + i, t, 24, 24 + i * 20, c[i] || '', 32)), D = (f, b, c = '', d = '') => [n('hd', 'total', 74, 10, 'lab'), ...(f ? [n('f', 'Food: ' + f, 74, 30, c, 36)] : []), ...(b ? [n('b', 'Bus: ' + b, 74, 54, d, 36)] : [])];
  PROJECTS.push({
    id: 'expenses', name: 'Expense tracker', after: 9, idea: true,
    intro: 'Write down what you spend, and let Python show where the money goes. At the end you get a version with a menu that remembers everything.',
    open: 'Where does all the money go? In this tutorial you build a program that knows the answer. We store each expense, add them up, save them, and finish with a clear report.',
    demo: { code: 'spent = [["Food", 120], ["Bus", 50], ["Food", 80]]\ntotal = {}\nfor name, amount in spent:\n    total[name] = total.get(name, 0) + amount\nprint(total)', steps: [
      s([1, 2], 'Three expenses are waiting. The dictionary for the totals is still empty.', [...L(), ...D()]),
      s(4, 'Food is not in the dictionary yet, so get() gives 0. We add 120.', [...L(['hot']), ...D(120, 0, 'hot')], '', [['l', 41, 24, 55, 29, 'hotline']]),
      s(4, 'Bus is new as well. It gets its own total of 50.', [...L(['', 'hot']), ...D(120, 50, '', 'hot')], '', [['l', 41, 44, 55, 53, 'hotline']]),
      s(4, 'Food is there already. Its total grows from 120 to 200.', [...L(['', '', 'hot']), ...D(200, 50, 'hot')], '', [['l', 41, 64, 55, 34, 'hotline']]),
      s(5, 'One loop gives the total for every category, however many there are.', [...L(), ...D(200, 50, 'good', 'good')], "{'Food': 200, 'Bus': 50}")
    ] },
    start: 'expenses = []\n\ndef add(amount, category):\n    # your code here\n    pass\n\nadd(120, "Food")\nadd(50, "Transport")\nadd(80, "Food")\n',
    steps: [
      { t: 'Store each expense', text: 'Every expense has an amount and a category. A small dictionary keeps the two together, and a list holds all the expenses in order.', code: 'pets = []\npets.append({"name": "Milo", "age": 3})\nprint(pets[0]["name"])', do: 'Finish the function add. It should append a dictionary with the keys amount and category to expenses. Then loop over expenses and print the category and the amount of each one.', hint: 'Inside add, write expenses.append({"amount": amount, "category": category}). The loop is for item in expenses, and item["category"] gives the category.', sol: s1,
        check: R`E=ns.get("expenses"); f=ns.get("add")
assert isinstance(E,list), "Keep a list called expenses."
assert callable(f), "Keep a function called add."
assert len(E)==3, "After the three calls, expenses should have 3 items. It has %d." % len(E)
assert all(isinstance(x,dict) and "amount" in x and "category" in x for x in E), "Each expense should be a dictionary with the keys amount and category."
assert E[0]["amount"]==120 and E[0]["category"]=="Food", "The first expense should be 120 for Food. Yours is %r." % (E[0],)
assert all(w in out for w in ("Food","Transport","120","50","80")), "Print the category and the amount of all three expenses."` },
      { t: 'Add up each category', text: 'A long list does not tell you much. A total for each category does. The animation above step 1 shows the idea: one dictionary, with one total for each name.', do: 'Write a function totals() that returns a dictionary with the total amount of each category. Print the result.', hint: 'Start with result = {}. In the loop, result[name] = result.get(name, 0) + item["amount"]. Return result after the loop, not inside it.', sol: s2,
        check: R`f=ns.get("totals"); assert callable(f), "Write a function called totals."
t=f(); assert isinstance(t,dict), "totals should return a dictionary. It returned %r." % (t,)
assert t=={"Food":200,"Transport":50}, "The totals should be 200 for Food and 50 for Transport. Yours are %r." % (t,)
E=ns["expenses"]; E.append({"amount":5,"category":"Gift"}); t=f(); E.pop()
assert t.get("Gift")==5, "totals should work for any category, not only Food and Transport."
assert "200" in out, "Remember to print the result."` },
      { t: 'Refuse wrong amounts', text: 'People type words, forget the number, or enter a minus sign. If wrong amounts get in, every total becomes wrong. So we check the text first.', code: 'try:\n    print(float("ten"))\nexcept ValueError:\n    print("That is not a number")', do: 'Write a function read_amount(text). It returns the amount as a number. If the text is not a number, or the number is 0 or less, it returns None. Try it with "12.50" and with "lunch".', hint: 'Put amount = float(text) inside try, and return None in except ValueError. After that, use if amount <= 0 to return None again.', sol: s3,
        check: R`f=ns.get("read_amount"); assert callable(f), "Write a function called read_amount."
try: a=[f("12.50"),f("7"),f("lunch"),f(""),f("0"),f("-5")]
except ValueError: raise AssertionError("Some text still stops the program. Put float(text) inside try, and catch ValueError.")
assert a[0]==12.5 and a[1]==7, "read_amount('12.50') should return 12.5. It returned %r." % (a[0],)
assert a[2] is None and a[3] is None, "Text that is not a number should give None."
assert a[4] is None and a[5] is None, "0 and numbers below 0 should give None."` },
      { t: 'Remember everything', text: 'When a program ends, its lists are gone. A file keeps them. The json module comes with Python and can write a whole list to a file and read it back.', code: 'import json\nwith open("pets.json", "w") as file:\n    json.dump(["cat", "dog"], file)\nwith open("pets.json") as file:\n    print(json.load(file))', do: 'Write save(), which stores expenses in a file named expenses.json. Write load(), which reads the file and returns the list. If there is no file yet, load() returns an empty list. Then save, and print what load() returns.', hint: 'Copy the pattern of the example. In load, put the reading inside try, and use except FileNotFoundError: return [].', sol: s4,
        check: R`import os
s=ns.get("save"); l=ns.get("load")
assert callable(s) and callable(l), "Write two functions called save and load."
if os.path.exists("expenses.json"): os.remove("expenses.json")
try: r=l()
except FileNotFoundError: raise AssertionError("load stops when there is no file yet. Catch FileNotFoundError and return an empty list.")
assert r==[], "Without a file, load should return an empty list. It returned %r." % (r,)
s(); assert os.path.exists("expenses.json"), "save should write a file named expenses.json."
assert l()==ns["expenses"], "load should return the same list that save has stored."` },
      { t: 'Print the report', text: 'Now we answer the question: where does the money go? We put the largest category first and show its share of everything.', code: 'points = {"Ana": 5, "Ben": 9}\nfor name in sorted(points, key=points.get, reverse=True):\n    print(name, points[name])', do: 'Write a function report(). For each category, largest first, it prints a line such as Food: 200.00 (80%). If there are no expenses, it prints No expenses yet. Then call report().', hint: 'The share is result[name] / everything * 100, where everything = sum(result.values()). In an f-string, :.2f shows two decimals and :.0f shows none.', sol: s5,
        check: R`import io,contextlib
f=ns.get("report"); assert callable(f), "Write a function called report."
def run():
    b=io.StringIO()
    with contextlib.redirect_stdout(b): f()
    return b.getvalue()
t=run(); L=[x.strip() for x in t.strip().splitlines()]
assert "Food: 200.00 (80%)" in L, "One line should be: Food: 200.00 (80%)"
assert "Transport: 50.00 (20%)" in L, "One line should be: Transport: 50.00 (20%)"
assert L.index("Food: 200.00 (80%)")<L.index("Transport: 50.00 (20%)"), "The largest category should come first."
E=ns["expenses"]; keep=E[:]; E.clear()
try: t=run()
except ZeroDivisionError: raise AssertionError("With no expenses, report divides by zero. Check for an empty list first.")
finally: E.extend(keep)
assert "no expenses" in t.lower(), "With no expenses, report should print: No expenses yet."
assert "Food: 200.00" in out, "Remember to call report() at the end."` }
    ],
    pc: { file: 'expense_tracker.py', q: 'The same tracker with a menu. It saves after every change, so your expenses are still there tomorrow.', after: 'A menu appears in the same window. Your expenses are saved in expenses.json, in the folder where the program is. Choose 4 to stop.', ideas: 'Add the date of each expense, or set a limit for one category and print a warning.', code: R`# An expense tracker with a small menu. It uses only what comes with Python.
import json
import math
from pathlib import Path

FILE = Path(__file__).with_name("expenses.json")


def load():
    if not FILE.exists():
        return []
    try:
        return json.loads(FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        raise SystemExit("expenses.json cannot be read. Rename it to keep a copy, then start again.")


def save(expenses):
    FILE.write_text(json.dumps(expenses, indent=2, ensure_ascii=False), encoding="utf-8")


def read_amount(text):
    try:
        amount = round(float(text), 2)
    except (ValueError, OverflowError):
        return None
    return amount if math.isfinite(amount) and amount > 0 else None


def totals(expenses):
    result = {}
    for item in expenses:
        name = item["category"]
        result[name] = result.get(name, 0) + item["amount"]
    return result


def report(expenses):
    if not expenses:
        print("No expenses yet.")
        return
    result = totals(expenses)
    everything = sum(result.values())
    print()
    for name in sorted(result, key=result.get, reverse=True):
        print(f"{name:<15}{result[name]:>12,.2f}{result[name] / everything:>8.0%}")
    print(f"{'Total':<15}{everything:>12,.2f}")


def main():
    expenses = load()
    print(f"Expense tracker. {len(expenses)} saved.")
    while True:
        print("\n1 Add   2 Report   3 Remove the last one   4 Stop")
        choice = input("Your choice: ").strip()
        if choice == "1":
            amount = read_amount(input("Amount: "))
            if amount is None:
                print("Type a number above 0, such as 12.50")
                continue
            category = input("Category: ").strip().capitalize() or "Other"
            expenses.append({"amount": amount, "category": category})
            save(expenses)
            print(f"Added {amount:,.2f} for {category}.")
        elif choice == "2":
            report(expenses)
        elif choice == "3":
            if expenses:
                gone = expenses.pop()
                save(expenses)
                print(f"Removed {gone['amount']:,.2f} for {gone['category']}.")
            else:
                print("There is nothing to remove.")
        elif choice == "4":
            break
        else:
            print("Type 1, 2, 3 or 4.")


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- ATTENDANCE REPORT ---------- */
{
  const files = R`import pandas as pd
from io import StringIO

# Invented practice data. Leave these lines as they are.
STUDENTS = """student_id,name
1,Ana
2,Ben
3,Carla
4,Dan
5,Ella
"""
ATTENDANCE = """date,student_id,status
2027-01-11,1,present
2027-01-11,2,Absent
2027-01-11,3,present
2027-01-11,4,present
2027-01-11,5,present
2027-01-12,1,present
2027-01-12,2,present
2027-01-12,3,Present
2027-01-12,4,absent
2027-01-12,5,present
2027-02-08,1,present
2027-02-08,2, absent
2027-02-08,3,absent
2027-02-08,4,present
2027-02-08,5,present
2027-02-09,1,present
2027-02-09,2,absent
2027-02-09,3,present
2027-02-09,4,ABSENT
2027-02-09,5,present
"""
`;
  const s1 = files + R`
students = pd.read_csv(StringIO(STUDENTS))
attendance = pd.read_csv(StringIO(ATTENDANCE))
attendance["status"] = attendance["status"].str.strip().str.lower()
print(attendance["status"].value_counts())
`, s2 = s1 + R`
full = attendance.merge(students, on="student_id", how="left")
full["absent"] = full["status"] == "absent"
print(full.head())
`, s3 = s2 + R`
rate = full.groupby("name")["absent"].mean() * 100
often = rate[rate >= 50].index.tolist()
print(rate)
print("Often absent:", often)
`, s4 = s3 + R`
full["date"] = pd.to_datetime(full["date"])
full["month"] = full["date"].dt.strftime("%Y-%m")
by_month = full.groupby("month")["absent"].mean() * 100
print(by_month)
`, s5 = s4.replace('import pandas as pd\n', 'import matplotlib.pyplot as plt\nimport pandas as pd\n') + R`
days = full.groupby("name")["absent"].sum().sort_values()
plt.barh(days.index, days.values)
plt.xlabel("Days absent")
plt.title("Absences by student")
plt.show()
`;
  const M = (c = []) => [n('h1', 'id', 10, 10, 'lab'), n('h2', 'absent', 30, 10, 'lab'), ...[[1, 0], [2, 1], [2, 1]].flatMap(([a, b], i) => [n('i' + i, a, 10, 26 + i * 17, c[i] || '', 12), n('a' + i, b, 30, 26 + i * 17, c[i] || '', 12)])];
  const N = (c = '') => [n('h3', 'name', 52, 10, 'lab'), ...['Ana', 'Ben', 'Ben'].map((t, i) => n('n' + i, t, 52, 26 + i * 17, c, 18))], K = [n('k1', '1 is Ana', 84, 26, '', 28), n('k2', '2 is Ben', 84, 43, '', 28)];
  PROJECTS.push({
    id: 'attendance', name: 'Attendance report', after: 15, idea: true,
    intro: 'Combine a class list with attendance marks, and find out who is often absent and whether it is getting worse. All the students are invented.',
    open: 'A teacher marks attendance every day. After a few months there are hundreds of marks, and nobody can see the pattern any more. In this tutorial you make Python find it.',
    demo: { code: 'import pandas as pd\nnames = pd.DataFrame({"id": [1, 2], "name": ["Ana", "Ben"]})\nmarks = pd.DataFrame({"id": [1, 2, 2], "absent": [0, 1, 1]})\nfull = marks.merge(names, on="id")\ncount = full.groupby("name")["absent"].sum()\nprint(count.to_dict())', steps: [
      s([2, 3], 'Each mark has only a student number. The names are in another table.', [...M(), ...K]),
      s(4, 'merge() looks up each number and adds the name.', [...M(['hot', 'hot', 'hot']), ...N('hot'), ...K]),
      s(5, 'groupby() puts the marks of each student together, and sum() counts the absences.', [...M(), ...N(), ...K, n('r1', 'Ana: 0', 30, 85, 'good', 28), n('r2', 'Ben: 2', 68, 85, 'hot', 28)]),
      s(6, 'Ben was absent two times. With real data, the code is the same.', [...M(), ...N(), ...K, n('r1', 'Ana: 0', 30, 85, 'good', 28), n('r2', 'Ben: 2', 68, 85, 'good', 28)], "{'Ana': 0, 'Ben': 2}")
    ] },
    start: files + '\n# read both tables here\n',
    steps: [
      { t: 'Read and clean', text: 'The status was typed by hand, so the same word appears as absent, Absent and ABSENT, and once with a space in front. To Python those are different words. StringIO lets pandas read text as if it were a file.', do: 'Read STUDENTS into a table named students, and ATTENDANCE into a table named attendance. Clean the status column, so that only present and absent are left. Print how often each one appears.', hint: 'pd.read_csv(StringIO(STUDENTS)) reads the first table. Clean with .str.strip().str.lower() and store the result in attendance["status"]. value_counts() counts each word.', sol: s1,
        check: R`import pandas as pd
a,b=ns.get("students"),ns.get("attendance")
assert isinstance(a,pd.DataFrame) and "name" in a.columns, "Read STUDENTS into a table named students."
assert isinstance(b,pd.DataFrame) and "status" in b.columns, "Read ATTENDANCE into a table named attendance."
S=sorted(b["status"].astype(str).unique()); assert S==["absent","present"], "status should hold only absent and present. Now it holds %s." % S
assert len(b)==20, "attendance should still have 20 rows."
assert "14" in out and "6" in out, "Print the counts: 14 times present and 6 times absent."` },
      { t: 'Add the names', text: 'A report with student numbers is hard to read. We merge the two tables. Then we add a column that is True for every absence, because pandas can count True values.', do: 'Merge attendance with students on student_id into a table named full, and keep every attendance row. Add a column named absent that is True when the status is absent.', hint: 'Use attendance.merge(students, on="student_id", how="left"). The new column is full["status"] == "absent".', sol: s2,
        check: R`f=ns.get("full"); assert f is not None, "Store the merged table in full."
assert "name" in f.columns and "status" in f.columns, "full should have both the name and the status column."
assert len(f)==20, "full should have 20 rows, one for each mark. It has %d." % len(f)
assert "absent" in f.columns, "Add a column named absent to full."
assert set(f["absent"].tolist())<={True,False}, "The absent column should hold True or False."
assert int(f["absent"].sum())==6, "There should be 6 absences. Your column has %s." % f["absent"].sum()` },
      { t: 'Find who is often absent', text: 'The mean of a True and False column is the share of True values. Times 100, that is a percentage. It is fairer than a count when some students joined later.', code: 'import pandas as pd\ns = pd.Series([True, False, False, True])\nprint(s.mean() * 100)', do: 'Store the percentage of absent days for each name in rate. Then make a list named often with the names of students who missed 50 percent or more. Print both.', hint: 'rate = full.groupby("name")["absent"].mean() * 100. The names are in the index: rate[rate >= 50].index.tolist().', sol: s3,
        check: R`r=ns.get("rate"); assert r is not None, "Store the percentages in rate."
r=r["absent"] if hasattr(r,"columns") and "absent" in r.columns else r
try: v={str(k):float(x) for k,x in r.items()}
except Exception: raise AssertionError("rate should hold one number for each name. Use groupby and mean.")
want={"Ana":0,"Ben":75,"Carla":25,"Dan":50,"Ella":0}
if v=={k:x/100 for k,x in want.items()}: raise AssertionError("Multiply by 100 to get percentages.")
assert set(v)==set(want) and all(abs(v[k]-want[k])<0.6 for k in want), "Ben should have 75 and Dan 50 percent. Your rate is %s." % v
o=ns.get("often"); assert o is not None, "Make a list named often."
assert sorted(o)==["Ben","Dan"], "often should hold Ben and Dan. Exactly 50 percent counts too. Yours is %s." % list(o)
assert "Ben" in out, "Remember to print the results."` },
      { t: 'Compare the months', text: 'Is attendance getting better or worse? The dates know the answer, but first they must become real dates.', do: 'Turn the date column of full into real dates. Add a column named month with text such as 2027-01. Store the percentage of absences in each month in by_month, and print it.', hint: 'Use pd.to_datetime first, then .dt.strftime("%Y-%m"). The rest is the same as in the last step, but grouped by month.', sol: s4,
        check: R`import pandas as pd
f=ns["full"]; assert pd.api.types.is_datetime64_any_dtype(f["date"]), "The date column is still text. Use pd.to_datetime and store the result in full."
assert "month" in f.columns, "Add a column named month to full."
b=ns.get("by_month"); assert b is not None, "Store the percentages in by_month."
b=b["absent"] if hasattr(b,"columns") and "absent" in b.columns else b
v={str(k):round(float(x),1) for k,x in b.items()}
assert v=={"2027-01":20.0,"2027-02":40.0}, "January should have 20 percent and February 40. Yours is %s." % v
assert "2027-02" in out, "Remember to print by_month."` },
      { t: 'Draw one clear chart', text: 'We want to compare students, so a bar chart fits. Bars that lie on their side leave room for names, and sorted bars are easier to read.', do: 'Count the absent days of each student and sort the result. Draw a bar chart with one bar for each student, a label on the axis that shows the days, and a title.', hint: 'full.groupby("name")["absent"].sum().sort_values() gives the numbers. plt.barh(days.index, days.values) draws the bars. Use plt.xlabel and plt.title.', sol: s5,
        check: R`import sys
assert "matplotlib.pyplot" in sys.modules, "Import matplotlib.pyplot as plt."
plt=sys.modules["matplotlib.pyplot"]; assert plt.get_fignums() and plt.gcf().axes, "No chart was drawn yet."
ax=plt.gcf().axes[0]; P=ax.patches
assert len(P)==5, "The chart should have 5 bars, one for each student. It has %d." % len(P)
w=sorted(round(p.get_width(),3) for p in P); h=sorted(round(p.get_height(),3) for p in P)
assert [0,0,1,2,3] in (w,h), "The bars should show the absent days: 0, 0, 1, 2 and 3."
assert (ax.get_xlabel() if [0,0,1,2,3]==w else ax.get_ylabel()).strip(), "Label the axis that shows the days."
assert ax.get_title().strip(), "Add a title with plt.title."` }
    ],
    pc: { file: 'attendance_report.py', install: 'python -m pip install pandas matplotlib', q: 'The whole report for your own class. It reads students.csv and attendance.csv, warns you about problems, and makes a report and a chart.', after: 'The first time, it makes two sample files for you to edit in Excel. Then it saves attendance_report.csv and attendance_chart.png in the same folder. Check the first and last date it prints. If the day and month are swapped, change EXCEL_DATES near the top.', ideas: 'Count late arrivals too, or compare the days of the week. An absence can have many reasons, so talk to the student before you decide anything. Keep real names private.', code: R`# Reads a class list and attendance marks, then makes a report and a chart. The sample students are made up.
from io import StringIO
from pathlib import Path

import matplotlib
matplotlib.use("Agg")  # save the chart as a picture instead of opening a window
import matplotlib.pyplot as plt
import pandas as pd

FOLDER = Path(__file__).parent
LIMIT = 20  # students who missed at least this percentage of days are marked
# Excel often rewrites 2027-01-15 as 1/15/2027. If your computer puts the day first, use "%d/%m/%Y" here.
EXCEL_DATES = "%m/%d/%Y"
WORDS = {"present": "present", "p": "present", "late": "present", "l": "present", "absent": "absent", "a": "absent"}
STUDENTS = """student_id,name
1,Ana
2,Ben
3,Carla
"""
ATTENDANCE = """date,student_id,status
2027-01-11,1,present
2027-01-11,2,absent
2027-01-11,3,present
2027-02-08,1,present
2027-02-08,2,absent
2027-02-08,3,late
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
    table = table[needed].dropna(how="all").copy()  # leaves out extra columns and empty rows
    for column in needed:
        table[column] = table[column].str.strip()
    return table


def main():
    students = read("students.csv", STUDENTS).dropna(subset=["student_id"]).drop_duplicates()
    twice = students.loc[students["student_id"].duplicated(), "student_id"].unique()
    if len(twice):
        raise SystemExit("Different students have the same id in students.csv. Correct these ids: " + ", ".join(twice))
    students["name"] = students["name"].fillna("(no name)")
    marks = read("attendance.csv", ATTENDANCE)

    typed = marks["date"].fillna("")
    marks["date"] = pd.to_datetime(typed, format="%Y-%m-%d", errors="coerce").fillna(
        pd.to_datetime(typed, format=EXCEL_DATES, errors="coerce"))
    marks["status"] = marks["status"].str.lower().map(WORDS)  # an unknown word becomes a gap
    bad = marks.isna().any(axis=1)
    print("Rows left out because the date, id or status is missing or unknown:", bad.sum())
    marks = marks[~bad]
    twice = marks.duplicated(["date", "student_id"], keep="last")
    print("Students marked twice on one day, only the last mark is kept:", twice.sum())
    marks = marks[~twice]

    full = marks.merge(students, on="student_id", how="left", validate="many_to_one")
    unknown = full["name"].isna()
    if unknown.any():
        print("Marks with an unknown student id:", ", ".join(full.loc[unknown, "student_id"].unique()))
    full = full[~unknown].copy()
    if full.empty:
        print("There are no complete rows to report.")
        return
    print("First and last date:", full["date"].min().strftime("%d %B %Y"), "to", full["date"].max().strftime("%d %B %Y"))

    full["absent"] = full["status"] == "absent"
    groups = full.groupby(["student_id", "name"])["absent"]  # the id keeps two students with the same name apart
    report = groups.agg(days="count", absent="sum", percent="mean").reset_index()
    report["percent"] = (report["percent"] * 100).round(1)
    report["note"] = ["Often absent" if p >= LIMIT else "" for p in report["percent"]]
    report = report.sort_values("percent", ascending=False)
    by_month = (full.groupby(full["date"].dt.strftime("%Y-%m"))["absent"].mean() * 100).round(1)

    print()
    print(report.to_string(index=False))
    print("\nPercentage absent in each month:")
    for month, percent in by_month.items():
        print(f"  {month}: {percent}%")

    try:
        report.to_csv(FOLDER / "attendance_report.csv", index=False, encoding="utf-8-sig")
    except PermissionError:
        raise SystemExit("attendance_report.csv is open in another program. Close it, then run this again.")
    drawn = report.iloc[::-1]
    plt.figure(figsize=(8, max(3, len(drawn) * 0.4)))
    plt.barh(range(len(drawn)), drawn["percent"], tick_label=drawn["name"])
    plt.axvline(LIMIT, color="black", linestyle="--")
    plt.xlabel("Percentage of days absent")
    plt.title(f"Absences by student (line at {LIMIT} percent)")
    plt.tight_layout()
    plt.savefig(FOLDER / "attendance_chart.png", dpi=150)
    print("\nSaved attendance_report.csv and attendance_chart.png")


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- PRICE PREDICTOR ---------- */
{
  const data = R`import pandas as pd

# Invented prices of twelve used phones
phones = pd.DataFrame({
    "age": [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6],
    "storage": [128, 256, 128, 256, 128, 256, 128, 256, 128, 256, 128, 256],
    "price": [18800, 20300, 16000, 17800, 14000, 14800, 11100, 12900, 9000, 9900, 6100, 7700]})
`;
  const plot = R`
plt.scatter(phones["age"], phones["price"])
plt.xlabel("Age in years")
plt.ylabel("Price")
plt.title("Older phones cost less")
plt.show()
`, fit = R`
X = phones[["age", "storage"]]
y = phones["price"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)
model = LinearRegression()
model.fit(X_train, y_train)
print("Learned from", len(X_train), "phones")
`, measure = R`
guesses = model.predict(X_test)
error = mean_absolute_error(y_test, guesses)
simple = mean_absolute_error(y_test, [y_train.mean()] * len(y_test))
print("Average mistake of the model:", round(error))
print("Average mistake without a model:", round(simple))
`, ask = R`
def predict_price(age, storage):
    if age < 1 or age > 6 or storage < 128 or storage > 256:
        return None
    phone = pd.DataFrame({"age": [age], "storage": [storage]})
    return round(model.predict(phone)[0])

print(predict_price(3, 128))
print(predict_price(20, 128))
`;
  const im = (...a) => data.replace('import pandas as pd\n', a.join('\n') + '\n'), PLT = 'import matplotlib.pyplot as plt', PDI = 'import pandas as pd', LR = 'from sklearn.linear_model import LinearRegression', TT = 'from sklearn.model_selection import train_test_split', ME = 'from sklearn.metrics import mean_absolute_error';
  const s1 = im(PLT, PDI) + plot, s2 = im(PLT, PDI, LR, TT) + plot + fit, s3 = im(PLT, PDI, LR, ME, TT) + plot + fit + measure, s4 = s3 + ask;
  const px = a => 15 + a * 14, dots = (c = '') => [18, 16, 14, 12].map((p, i) => n('d' + i, '', px(i + 1), 90 - p * 4, 'dot ' + c)), ax = [n('ay', 'price', 12, 10, 'lab'), n('ax', 'age', 88, 90, 'lab')];
  PROJECTS.push({
    id: 'prices', name: 'Price predictor', after: 16, idea: true,
    intro: 'Let Python learn from the prices of used phones, and estimate the price of another one. You also measure how wrong it usually is. All the prices are invented.',
    open: 'You want to sell your old phone. What is a fair price? You could look at what similar phones cost. That is exactly what we will teach the computer to do.',
    demo: { code: 'from sklearn.linear_model import LinearRegression\nage = [[1], [2], [3], [4]]\nprice = [18, 16, 14, 12]\nmodel = LinearRegression()\nmodel.fit(age, price)\nprint(round(model.predict([[5]])[0], 1))', steps: [
      s([2, 3], 'Four phones. Each dot shows its age and its price in thousands.', [...ax, ...dots()]),
      s([4, 5], 'The model finds the line that fits the dots best.', [...ax, ...dots('hot')], '', [['l', px(1), 18, px(4), 42, 'hotline']]),
      s(6, 'For a phone that is 5 years old, we follow the line a little further.', [...ax, ...dots(), n('q', '', px(5), 50, 'dot hot')], '', [['l', px(1), 18, px(5), 50, 'hotline']]),
      s(6, 'The estimate is 10. Real prices are never this tidy, so we will also measure the mistakes.', [...ax, ...dots(), n('q', '', px(5), 50, 'dot hot'), n('t', '10.0', px(5), 64, 'hot', 16)], '10.0', [['l', px(1), 18, px(5), 50, 'hotline']])
    ] },
    start: data + '\n# draw the chart here\n',
    steps: [
      { t: 'Look at the data first', text: 'Before you use a model, look for a pattern with your own eyes. If you cannot see one, a straight line will not help either.', do: 'Draw a scatter plot with the age on the x axis and the price on the y axis. Label both axes and add a title.', hint: 'Import matplotlib.pyplot as plt. Then use plt.scatter(phones["age"], phones["price"]), plt.xlabel, plt.ylabel and plt.title.', sol: s1,
        check: R`import sys
assert "matplotlib.pyplot" in sys.modules, "Import matplotlib.pyplot as plt."
plt=sys.modules["matplotlib.pyplot"]; assert plt.get_fignums() and plt.gcf().axes, "No chart was drawn yet."
ax=plt.gcf().axes[0]; C=[c for c in ax.collections if len(c.get_offsets())==12]
assert C, "Draw one dot for each of the 12 phones with plt.scatter."
p=C[0].get_offsets(); assert max(p[:,0])==6 and max(p[:,1])==20300, "Put the age on the x axis and the price on the y axis."
assert ax.get_xlabel().strip() and ax.get_ylabel().strip(), "Label both axes."
assert ax.get_title().strip(), "Add a title."` },
      { t: 'Train the model', text: 'The model gets two clues: the age and the storage. We hide a quarter of the phones, because we need them later for an honest test.', do: 'Store the columns age and storage in X, and price in y. Split them into X_train, X_test, y_train and y_test with test_size=0.25 and random_state=1. Then train a LinearRegression named model on the training part only.', hint: 'X = phones[["age", "storage"]] needs two pairs of square brackets. train_test_split gives four results, in the order X_train, X_test, y_train, y_test.', sol: s2,
        check: R`m=ns.get("model"); assert m is not None, "Store the model in a variable named model."
a,b=ns.get("X_train"),ns.get("X_test"); assert a is not None and b is not None, "Split the data into X_train, X_test, y_train and y_test."
assert len(a)==9 and len(b)==3, "With test_size=0.25 there should be 9 phones for training and 3 for the test. You have %d and %d." % (len(a),len(b))
assert hasattr(m,"coef_"), "The model has not learned yet. Call model.fit(X_train, y_train)."
assert getattr(m,"n_features_in_",0)==2, "The model should learn from two columns: age and storage."
from sklearn.linear_model import LinearRegression
r=LinearRegression().fit(a,ns["y_train"]); assert abs(r.coef_-m.coef_).max()<1e-6, "Train the model only on X_train and y_train, not on all the phones."` },
      { t: 'Measure the mistakes', text: 'A prediction without its usual mistake is only half an answer. We also compare it with a very simple guess: always say the average price. A useful model must beat that.', code: 'from sklearn.metrics import mean_absolute_error\nreal = [10, 20]\nguess = [12, 17]\nprint(mean_absolute_error(real, guess))', do: 'Predict the prices of X_test and store the average mistake in error. Then store the average mistake of the simple guess, the mean of y_train, in simple. Print both.', hint: 'error = mean_absolute_error(y_test, model.predict(X_test)). For the simple guess, make a list: [y_train.mean()] * len(y_test).', sol: s3,
        check: R`import numpy as np
m,b,t,yt=ns["model"],ns["X_test"],ns["y_test"],ns["y_train"]
e=ns.get("error"); assert e is not None, "Store the average mistake of the model in error."
we=float(np.mean(abs(np.asarray(t)-m.predict(b)))); assert abs(float(e)-we)<1, "error should be about %d. Compare y_test with the predictions for X_test." % round(we)
k=ns.get("simple"); assert k is not None, "Store the average mistake of the simple guess in simple."
wk=float(np.mean(abs(np.asarray(t)-np.asarray(yt).mean()))); assert abs(float(k)-wk)<1, "simple should be about %d. Use the mean of y_train as the guess for every phone in the test." % round(wk)
o=out.replace(",","")
assert all(str(int(x)) in o or str(round(float(x))) in o for x in (we,wk)), "Print both average mistakes."` },
      { t: 'Answer a question', text: 'Now we wrap the model in a function that is easy to use. The model has only seen phones from 1 to 6 years old. For a phone that is 20 years old it would even give a price below zero, so we refuse to guess outside our examples.', do: 'Write a function predict_price(age, storage) that returns the predicted price as a rounded number. If the age is not between 1 and 6, or the storage is not between 128 and 256, return None. Try it with two phones.', hint: 'Check the limits first. Then put the two values in a small table: pd.DataFrame({"age": [age], "storage": [storage]}). Return round(model.predict(phone)[0]).', sol: s4,
        check: R`import pandas as pd
f=ns.get("predict_price"); assert callable(f), "Write a function called predict_price."
m=ns["model"]
for a,g in [(3,128),(1,256),(6,128)]:
    w=float(m.predict(pd.DataFrame({"age":[a],"storage":[g]}))[0]); r=f(a,g)
    assert r is not None, "predict_price(%d, %d) is inside the examples, so it should return a price." % (a,g)
    assert abs(float(r)-w)<=1, "predict_price(%d, %d) should return about %d. It returned %r." % (a,g,round(w),r)
for a,g in [(20,128),(0,128),(3,16),(3,1024)]: assert f(a,g) is None, "predict_price(%d, %d) is outside the examples, so it should return None." % (a,g)` }
    ],
    pc: { file: 'price_predictor.py', install: 'python -m pip install pandas scikit-learn', q: 'The same idea for your own examples. It reads phones.csv, learns from it, and asks you about one phone.', after: 'The first time, it makes a sample phones.csv with invented prices. Replace them with real examples in Excel. Every column except price must be a number and becomes a clue. More examples usually give better estimates.', ideas: 'Add a column for the battery health or the screen size. You can also use it for bicycles or laptops, as long as you have examples.', code: R`# Learns prices from phones.csv and estimates a new one. The sample prices are invented.
from pathlib import Path

import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

FILE = Path(__file__).with_name("phones.csv")
SAMPLE = """age,storage,price
1,128,18800
1,256,20300
2,128,16000
2,256,17800
3,128,14000
3,256,14800
4,128,11100
4,256,12900
5,128,9000
5,256,9900
6,128,6100
6,256,7700
"""


def ask_number(question):
    while True:
        try:
            return float(input(question))
        except ValueError:
            print("Type a number, such as 3")


def main():
    if not FILE.exists():
        FILE.write_text(SAMPLE, encoding="utf-8-sig")
        print("Made a sample phones.csv with invented prices.")
    table = pd.read_csv(FILE, encoding="utf-8-sig", sep=None, engine="python")  # finds out whether , or ; is used
    table.columns = table.columns.str.strip().str.lower()
    if "price" not in table.columns or len(table.columns) < 2:
        raise SystemExit("phones.csv needs a column named price and at least one other column.")
    table = table.apply(pd.to_numeric, errors="coerce")
    complete = table.dropna()
    print(f"Using {len(complete)} examples. Left out because something is missing or not a number: {len(table) - len(complete)}")
    if len(complete) < 8:
        raise SystemExit("Add more examples. This program needs at least 8.")

    clues = complete.drop(columns="price")
    prices = complete["price"]
    X_train, X_test, y_train, y_test = train_test_split(clues, prices, test_size=0.25, random_state=1)
    model = LinearRegression().fit(X_train, y_train)
    error = mean_absolute_error(y_test, model.predict(X_test))
    simple = mean_absolute_error(y_test, [y_train.mean()] * len(y_test))
    print(f"In a test with {len(y_test)} hidden examples, the average mistake was {error:,.0f}.")
    if error >= simple:
        print("Be careful: guessing the average price would be just as good. Add more examples or better clues.")

    model.fit(clues, prices)  # after the test, learn from every example
    print("\nDescribe the one you want to estimate.")
    answer = {name: ask_number(f"{name}: ") for name in clues.columns}
    outside = [name for name, value in answer.items() if not clues[name].min() <= value <= clues[name].max()]
    if outside:
        print("I will not guess, because this is outside my examples:", ", ".join(outside))
        return
    guess = model.predict(pd.DataFrame([answer]))[0]
    print(f"Estimated price: about {guess:,.0f}")


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- CLASS ANNOUNCEMENTS ---------- */
{
  const s1 = R`from flask import Flask
app = Flask(__name__)

@app.route("/")
def home():
    return "<h1>Class news</h1><p>Welcome back!</p>"

visitor = app.test_client()
print(visitor.get("/").text)
`;
  const head = R`from flask import Flask
from markupsafe import escape
app = Flask(__name__)

news = [
    {"title": "No class on Friday", "text": "Enjoy the long weekend."},
    {"title": "Book fair", "text": "Bring your reading list."}]
`, home = R`
@app.route("/")
def home():
    page = "<h1>Class news</h1>"
    for item in reversed(news):
        page += f"<h2>{escape(item['title'])}</h2><p>{escape(item['text'])}</p>"
    return page
`, one = R`
@app.route("/news/<int:number>")
def show(number):
    if number < 1 or number > len(news):
        return "There is no such announcement.", 404
    item = news[number - 1]
    return f"<h1>{escape(item['title'])}</h1><p>{escape(item['text'])}</p>"
`, add = R`
@app.route("/add", methods=["POST"])
def add():
    title = request.form.get("title", "").strip()
    text = request.form.get("text", "").strip()
    if not title or not text:
        return "Please fill in the title and the text.", 400
    news.append({"title": title, "text": text})
    return redirect("/")
`, v = '\nvisitor = app.test_client()\n';
  const s2 = head + home + v + 'print(visitor.get("/").text)\n', s3 = head + home + one + v + R`print(visitor.get("/news/1").text)
print(visitor.get("/news/99").status_code)
`, s4 = head.replace('from flask import Flask', 'from flask import Flask, redirect, request') + home + one + add + v + R`visitor.post("/add", data={"title": "Exam on Monday", "text": "Good luck!"})
print(visitor.get("/").text)
`;
  const Z = [n('zb', 'Browser', 17, 50, 'zone', 30, 88), n('za', 'Flask app', 67, 50, 'zone', 62, 88)];
  PROJECTS.push({
    id: 'news', name: 'Class announcements page', after: 17, idea: true,
    intro: 'Build a small website that shows the latest news of a class or club. At the end you can add announcements with a form in your own browser.',
    open: 'Think of the notice board at school. Somebody pins a message on it, and everybody can read it. In this tutorial you build that board as a small website.',
    demo: { code: 'from flask import Flask\napp = Flask(__name__)\nnews = ["No class on Friday"]\n\n@app.route("/")\ndef home():\n    return "<h1>" + news[0] + "</h1>"\n\nprint(app.test_client().get("/").text)', steps: [
      s([2, 3], 'The app keeps the news in a list. Later, a file will remember it.', [...Z, n('d', 'No class on Friday', 67, 32, '', 52)]),
      s(9, 'A visitor asks for the page.', [...Z, n('d', 'No class on Friday', 67, 32, '', 52), n('q', '/', 17, 32, 'hot', 12)]),
      s([5, 6, 7], 'The function home takes the news and puts HTML tags around it.', [...Z, n('d', 'No class on Friday', 67, 32, 'good', 52), n('f', 'home()', 67, 62, 'hot', 28), n('q', '/', 17, 32, '', 12)], '', [['l', 67, 39, 67, 55, 'hotline']]),
      s(9, 'The browser receives the text and draws it as a heading.', [...Z, n('d', 'No class on Friday', 67, 32, '', 52), n('f', 'home()', 67, 62, '', 28), n('p', 'No class...', 17, 62, 'good', 26)], '<h1>No class on Friday</h1>', [['l', 53, 62, 31, 62, 'hotline']])
    ] },
    start: 'from flask import Flask\napp = Flask(__name__)\n\n# add your page here\n\nvisitor = app.test_client()\nprint(visitor.get("/").text)\n',
    steps: [
      { t: 'Show one page', text: 'We start with the smallest website that works: one address and one message. In the code box we use a pretend visitor. On your own computer, a real browser will do that job.', do: 'Add a route for the address / with a function that returns a heading with the text Class news, and a short welcome below it.', hint: 'Put @app.route("/") directly above def home():. Return one string with the tags h1 and p, such as "<h1>Class news</h1><p>Welcome back!</p>".', sol: s1,
        check: R`a=ns.get("app"); assert a is not None, "Keep the line app = Flask(__name__)."
r=a.test_client().get("/"); assert r.status_code!=404, "There is no page at / yet. Add @app.route('/') above your function."
assert r.status_code==200, "The page at / gives an error. Does the function return text?"
t=r.text.lower().replace(" ",""); assert "<h1>classnews</h1>" in t, "Put the heading Class news between <h1> and </h1>."` },
      { t: 'Show a list of news', text: 'A list of dictionaries holds the announcements. The function builds the page in a loop. We put escape() around every text that people typed, so nobody can hide a script in an announcement.', code: 'from markupsafe import escape\ntitle = "<b>Hello</b>"\nprint(f"<h2>{escape(title)}</h2>")', do: 'Make a list named news with two dictionaries, each with a title and a text. Change home so that it shows every announcement, with the newest one, the last in the list, at the top. Use escape for each title and text.', hint: 'Start with page = "<h1>Class news</h1>". Loop over reversed(news) and add an f-string to page for each item. Use an f-string and not +, because + would also escape your own tags. Return page after the loop.', sol: s2,
        check: R`N=ns.get("news"); assert isinstance(N,list) and len(N)>=2, "Make a list named news with at least two announcements."
assert all(isinstance(x,dict) and "title" in x and "text" in x for x in N), "Each announcement should be a dictionary with the keys title and text."
c=ns["app"].test_client(); from markupsafe import escape
r=c.get("/"); assert r.status_code==200, "The page at / gives an error."
P=[r.text.find(str(escape(x["title"]))) for x in N]; assert min(P)>=0, "The page should show the title of every announcement."
assert all(str(escape(x["text"])) in r.text for x in N), "The page should show the text of every announcement."
N.append({"title":"ZZ<script>1</script>","text":"<img src=x>"}); t=c.get("/").text; N.pop()
assert "ZZ" in t, "The page should use the list news each time, so that new announcements appear."
assert "<script>" not in t and "<img" not in t, "A script in an announcement would run. Put escape() around the title and the text."
assert "<h1>" in t.lower(), "Your own tags were escaped too. Build the lines with an f-string instead of +."
assert t.find("ZZ")<t.find(str(escape(N[0]["title"]))), "The newest announcement should be at the top. Loop over reversed(news)."` },
      { t: 'Give each item an address', text: 'With an address such as /news/1, people can share one announcement. But what if somebody asks for number 99? Then we say so politely, with the code 404, which means not found.', code: 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef home():\n    return "Nothing here", 404\n\nprint(app.test_client().get("/").status_code)', do: 'Add the route /news/ followed by a whole number. It shows the title and the text of that announcement. Number 1 is the first in the list. If the number does not exist, return a short message with the code 404.', hint: 'Use @app.route("/news/<int:number>"). First check if number < 1 or number > len(news). The item is news[number - 1], because lists start at 0.', sol: s3,
        check: R`N=ns["news"]; c=ns["app"].test_client(); from markupsafe import escape
r=c.get("/news/1"); assert r.status_code!=404, "The address /news/1 is not found. Is the route /news/<int:number>?"
assert r.status_code==200, "The page /news/1 gives an error."
assert str(escape(N[0]["title"])) in r.text and str(escape(N[0]["text"])) in r.text, "/news/1 should show the title and the text of the first announcement."
assert str(escape(N[1]["title"])) in c.get("/news/2").text, "/news/2 should show the second announcement."
for k in (99,0,len(N)+1):
    s=c.get("/news/%d"%k).status_code; assert s==404, "/news/%d does not exist, so it should give the code 404. It gives %d." % (k,s)
N.append({"title":"<script>x</script>","text":"y"}); t=c.get("/news/%d"%len(N)).text; N.pop()
assert "<script>" not in t, "Use escape() on this page too."
assert c.get("/").status_code==200, "The page at / should still work."` },
      { t: 'Add news with a form', text: 'A form sends what somebody typed to an address with the method POST. The function reads it from request.form, checks it, and adds it to the list. Then redirect sends the visitor back to the first page.', code: 'from flask import Flask, request\napp = Flask(__name__)\n\n@app.route("/hi", methods=["POST"])\ndef hi():\n    return "Hi " + request.form.get("name", "")\n\nprint(app.test_client().post("/hi", data={"name": "Ana"}).text)', do: 'Add the route /add with the method POST. Read title and text from the form, without spaces at the ends. If one of them is empty, return a message with the code 400. Otherwise add the announcement to news and redirect to /.', hint: 'Import redirect and request from flask. Read with request.form.get("title", "").strip(). After news.append(...), use return redirect("/").', sol: s4,
        check: R`N=ns["news"]; c=ns["app"].test_client(); k=len(N)
r=c.post("/add",data={"title":" Trip ","text":" Bring lunch "}); assert r.status_code not in (404,405), "There is no route /add for POST yet. Use methods=['POST']."
assert r.status_code<500, "The page /add gives an error."
assert len(N)==k+1, "After sending the form, news should have one more item."
assert N[-1].get("title")=="Trip" and N[-1].get("text")=="Bring lunch", "Store the title and the text without spaces at the ends. You stored %r." % (N[-1],)
assert r.status_code in (301,302,303) and r.headers.get("Location","").rstrip("/") in ("","http://localhost"), "After adding, send the visitor back with redirect('/')."
for d in ({"title":"","text":"x"},{"title":"x","text":"   "},{}):
    m=len(N); r=c.post("/add",data=d); assert len(N)==m, "An empty title or text should not be added."
    assert r.status_code==400, "For an empty title or text, return a message with the code 400. It gives %d." % r.status_code
assert "Trip" in c.get("/").text, "The new announcement should appear on the first page."` }
    ],
    pc: { file: 'class_news.py', install: 'python -m pip install flask', q: 'The full website with a form. It saves the announcements in a file, so they are still there next time.', after: 'Then open http://127.0.0.1:5000 in your browser. Only your own computer can see it. Press Ctrl + C in the terminal to stop it.', ideas: 'Add the date to each announcement, or a colour for important ones. Before you put a site like this on the internet, it needs a login, because now anyone who opens it can add and remove news.', code: R`# A small notice board. It runs only on this computer. A public site would need a login.
import json
from pathlib import Path

from flask import Flask, redirect, request
from markupsafe import escape

FILE = Path(__file__).with_name("news.json")
app = Flask(__name__)

STYLE = """<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Class news</title><style>
body{font:18px/1.5 "Segoe UI",sans-serif;max-width:640px;margin:32px auto;padding:0 16px}
article{border-left:4px solid #306998;padding:4px 16px;margin:20px 0}h2{margin:0}
input,textarea{font:inherit;width:100%;box-sizing:border-box;margin:4px 0 12px;padding:8px}
button{font:inherit;padding:6px 14px}</style>"""


def load():
    if not FILE.exists():
        return {"last_id": 0, "items": []}
    try:
        return json.loads(FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        raise SystemExit("news.json cannot be read. Rename it to keep a copy, then start again.")


def save():
    FILE.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")


data = load()
news = data["items"]


@app.route("/")
def home():
    page = STYLE + "<h1>Class news</h1>"
    for item in reversed(news):
        page += f"""<article><h2><a href="/news/{item['id']}">{escape(item['title'])}</a></h2><p>{escape(item['text'])}</p>
<form method="post" action="/remove/{item['id']}"><button>Remove</button></form></article>"""
    if not news:
        page += "<p>There is no news yet.</p>"
    return page + """<h2>Add news</h2><form method="post" action="/add">
<label>Title <input name="title" maxlength="80" required></label>
<label>Text <textarea name="text" rows="3" maxlength="1000" required></textarea></label>
<button>Add</button></form>"""


@app.route("/news/<int:number>")
def show(number):
    for item in news:
        if item["id"] == number:
            return STYLE + f"<h1>{escape(item['title'])}</h1><p>{escape(item['text'])}</p><p><a href='/'>All news</a></p>"
    return STYLE + "<p>There is no such announcement.</p><p><a href='/'>All news</a></p>", 404


@app.route("/add", methods=["POST"])
def add():
    title = request.form.get("title", "").strip()[:80]
    text = request.form.get("text", "").strip()[:1000]
    if not title or not text:
        return STYLE + "<p>Please fill in the title and the text.</p><p><a href='/'>Back</a></p>", 400
    data["last_id"] += 1  # a number is never used again, so old links stay correct
    news.append({"id": data["last_id"], "title": title, "text": text})
    save()
    return redirect("/")


@app.route("/remove/<int:number>", methods=["POST"])
def remove(number):
    news[:] = [item for item in news if item["id"] != number]
    save()
    return redirect("/")


if __name__ == "__main__":
    app.run()  # this server is for your own computer only
` }
  });
}

/* ---------- SAVINGS PLANNER ---------- */
{
  const s1 = R`goal = 12000
monthly = 1000
saved = 0
months = 0
while saved < goal:
    saved += monthly
    months += 1
print(months)
`, s2 = R`def months_needed(goal, monthly, start=0):
    if start >= goal:
        return 0
    if monthly <= 0:
        return None
    saved = start
    months = 0
    while saved < goal:
        saved += monthly
        months += 1
    return months

print(months_needed(12000, 1000))
print(months_needed(12000, 1000, 5000))
print(months_needed(12000, 0))
`, f3 = R`def months_needed(goal, monthly, start=0, rate=0):
    if start >= goal:
        return 0
    if monthly <= 0:
        return None
    saved = start
    months = 0
    while saved < goal:
        saved += saved * rate / 100 / 12
        saved += monthly
        months += 1
    return months
`, s3 = f3 + R`
print(months_needed(50000, 2000))
print(months_needed(50000, 2000, rate=6))
`, s4 = f3 + R`
def as_text(months):
    if months is None:
        return "never"
    return f"{months // 12} years and {months % 12} months"

goal = 50000
plans = {}
for monthly in [1000, 2000, 4000]:
    plans[monthly] = months_needed(goal, monthly)
    print(f"{monthly:,} a month: {as_text(plans[monthly])}")
`;
  const bars = k => [n('g', 'goal 3000', 84, 24, 'lab'), ...[1, 2, 3].slice(0, k).flatMap(i => [n('b' + i, '', i * 20, 88, 'bar' + (i === k ? ' hot' : ''), 13, i * 21), n('t' + i, i * 1000, i * 20, 80 - i * 21, 'lab'), n('m' + i, 'month ' + i, i * 20, 95, 'lab')])], G = [['g', 4, 25, 72, 25, 'hotline']];
  PROJECTS.push({
    id: 'savings', name: 'Savings planner', after: 18, idea: true,
    intro: 'Type a goal and a monthly amount, and find out how long it takes to get there. It teaches the calculation and does not tell you what to do with your money.',
    open: 'A new bicycle, a laptop, or a trip. Big goals feel far away until you know the number of months. In this tutorial you build a program that counts them for you.',
    demo: { code: 'goal = 3000\nsaved = 0\nmonths = 0\nwhile saved < goal:\n    saved += 1000\n    months += 1\nprint(months)', steps: [
      s([1, 2, 3], 'The goal is 3000. The line shows how high we must get. Nothing is saved yet.', bars(0), '', G),
      s([4, 5, 6], 'We are below the goal, so the loop runs. One month later there is 1000.', bars(1), '', G),
      s([4, 5, 6], 'Still below the goal, so the loop runs again.', bars(2), '', G),
      s([4, 5, 6], 'After month 3 there is 3000. The goal is reached.', bars(3), '', G),
      s([4, 7], 'Now saved is no longer smaller than the goal. The loop stops, and we print the number of months.', bars(3), '3', G)
    ] },
    start: 'goal = 12000\nmonthly = 1000\nsaved = 0\nmonths = 0\n# your loop here\n\nprint(months)\n',
    steps: [
      { t: 'Count the months', text: 'We do not know how many months it takes, so a for loop does not fit well. A while loop repeats for as long as something is true. Here, that is: we have not reached the goal yet.', do: 'Write a while loop that adds monthly to saved, and adds 1 to months, until saved reaches the goal. Then print months.', hint: 'The loop starts with while saved < goal: and has two lines inside, saved += monthly and months += 1.', sol: s1,
        check: R`m=ns.get("months"); assert m is not None, "Keep the variable months."
assert "while" in src, "Use a while loop, because you do not know the number of months yet."
assert m==12, "With 1000 a month, it takes 12 months to save 12000. Your months is %r." % (m,)
assert ns.get("saved")==12000, "saved should be 12000 at the end. It is %r." % (ns.get("saved"),)
assert "12" in out, "Print months."` },
      { t: 'Make it a function', text: 'With a function you can ask about any goal. But be careful: if somebody saves 0 each month, the loop never ends. We stop that before the loop starts.', do: 'Write a function months_needed(goal, monthly, start=0) that returns the number of months. start is the money you already have. If start has reached the goal, return 0. If monthly is 0 or less, return None.', hint: 'Do the two checks first, each with its own return. Then set saved = start and months = 0, use the same loop as before, and return months after the loop.', sol: s2,
        check: R`import re
f=ns.get("months_needed"); assert callable(f), "Write a function called months_needed."
assert re.search(r"monthly\s*(<=?|>)\s*[01]|not monthly|0\s*(>=?|<)\s*monthly|monthly\s*==\s*0",src), "Check monthly before the loop, because with 0 the loop would never end."
for a,w in [((12000,1000),12),((12500,1000),13),((12000,1000,5000),7),((1000,100,1000),0),((1000,100,2000),0)]:
    r=f(*a); assert r==w, "months_needed%r should return %d. It returned %r." % (a,w,r)
for a in ((12000,0),(12000,-5)): r=f(*a); assert r is None, "With %d a month, the function should return None. It returned %r." % (a[1],r)` },
      { t: 'Add interest', text: 'Some savings earn interest. A yearly rate of 6 percent is about half a percent each month, so we divide by 100 and by 12. Real banks may calculate it in another way, and the rate can change.', code: 'saved = 1000\nrate = 6\nsaved += saved * rate / 100 / 12\nprint(saved)', do: 'Add a fourth parameter rate=0, the interest for one year in percent. In each month, first add the interest on the money that is already there, and then add the monthly amount.', hint: 'The new line goes at the start of the loop: saved += saved * rate / 100 / 12. With rate=0 it adds nothing, so the old answers stay the same.', sol: s3,
        check: R`f=ns.get("months_needed"); assert callable(f), "Keep the function months_needed."
def ref(g,m,s=0,r=0):
    n=0
    while s<g: s+=s*r/100/12; s+=m; n+=1
    return n
try: a=f(50000,2000,0,6)
except TypeError: raise AssertionError("months_needed should accept a fourth value: def months_needed(goal, monthly, start=0, rate=0).")
assert f(12000,1000)==12, "Without a rate, the old answers should stay the same."
assert f(12000,0) is None and f(1000,100,2000)==0, "Keep the two checks at the start of the function."
for g,m,s,r in [(50000,2000,0,6),(100000,1500,10000,12),(200000,1000,50000,5)]:
    w=ref(g,m,s,r); x=f(g,m,s,r); assert x is not None and abs(x-w)<=1, "months_needed(%d, %d, %d, %d) should return %d. It returned %r. Did you divide the rate by 100 and by 12?" % (g,m,s,r,w,x)` },
      { t: 'Compare plans', text: 'One answer is useful, but a comparison helps you decide. Nobody thinks in 50 months, so we also turn the number into years and months.', code: 'months = 30\nprint(months // 12, "years")\nprint(months % 12, "months")', do: 'Write a function as_text(months) that returns text such as 2 years and 6 months, or never when months is None. Then make a dictionary named plans with the months needed for a goal of 50000 with 1000, 2000 and 4000 a month. Print one line for each plan.', hint: '// gives whole years, and % gives the months that are left. Loop over [1000, 2000, 4000] and store each result with plans[monthly] = months_needed(goal, monthly).', sol: s4,
        check: R`f=ns.get("as_text"); assert callable(f), "Write a function called as_text."
for m,w in [(30,"2 years and 6 months"),(12,"1 years and 0 months"),(5,"0 years and 5 months")]:
    r=str(f(m)).strip().lower(); y,k=m//12,m%12
    ok=[w]+["%d year%s and %d month%s"%(y,"" if y==1 else "s",k,"" if k==1 else "s")]
    assert r in ok, "as_text(%d) should return: %s. It returned: %s" % (m,ok[-1] if m==12 else w,r)
assert str(f(None)).strip().lower().rstrip(".")=="never", "as_text(None) should return never."
p=ns.get("plans"); assert isinstance(p,dict), "Make a dictionary named plans."
assert p=={1000:50,2000:25,4000:13}, "plans should be 50, 25 and 13 months. Yours is %r." % (p,)
assert "4 years and 2 months" in out, "Print one line for each plan, with the text from as_text."` }
    ],
    pc: { file: 'savings_planner.py', q: 'The planner asks you for your numbers and shows a table, year by year.', after: 'Answer the four questions. The interest is only an estimate, because real rates change and banks calculate in different ways.', ideas: 'Compare two plans side by side, or save the table in a CSV file and draw a chart.', code: R`# A savings planner. It shows the calculation and is not financial advice.
import math

LONGEST = 100 * 12  # stop after 100 years


def ask(question, smallest, default=None):
    while True:
        text = input(question).strip()
        if not text and default is not None:
            return default
        try:
            number = float(text)
        except ValueError:
            number = math.nan
        if math.isfinite(number) and number >= smallest:
            return number
        print(f"Type a number of at least {smallest}, without commas.")


def plan(goal, monthly, start, rate):
    """Returns the money after each month, or None when the goal is too far away."""
    saved = start
    history = []
    while round(saved, 2) < goal:  # rounding hides tiny differences in decimal numbers
        if len(history) == LONGEST:
            return None
        saved += saved * rate / 100 / 12
        saved += monthly
        history.append(saved)
    return history


def as_text(months):
    years, rest = divmod(months, 12)
    return f"{years} year{'' if years == 1 else 's'} and {rest} month{'' if rest == 1 else 's'}"


def main():
    goal = ask("How much do you need? ", 1)
    start = ask("How much do you have now? (Enter for 0) ", 0, 0)
    monthly = ask("How much can you save each month? ", 1)
    rate = ask("Yearly interest in percent? (Enter for 0) ", 0, 0)
    history = plan(goal, monthly, start, rate)
    if history is None:
        print("That would take more than 100 years. Try a larger monthly amount.")
        return
    if not history:
        print("You already have enough.")
        return
    print(f"\nYou reach {goal:,.2f} in {as_text(len(history))}.\n")
    for month, saved in enumerate(history, start=1):
        if month % 12 == 0 or month == len(history):
            print(f"After {as_text(month):<26}{saved:>16,.2f}")
    paid = start + monthly * len(history)
    interest = round(history[-1] - paid, 2) + 0  # + 0 turns -0.0 into 0.0
    print(f"\nYou put in {paid:,.2f}. Interest: {interest:,.2f}")


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- FLASHCARDS ---------- */
{
  const deck = R`deck = [
    ["dog", "aso"],
    ["cat", "pusa"],
    ["sun", "araw"]]
`, show = R`
def show(card, turned):
    if turned:
        return card[1]
    return card[0]
`, mark = R`
def mark(deck, known):
    card = deck.pop(0)
    if not known:
        deck.append(card)
    return len(deck)
`, read = R`
def read_cards(text):
    cards = []
    for line in text.splitlines():
        if ";" not in line:
            continue
        front, back = line.split(";", 1)
        if front.strip() and back.strip():
            cards.append([front.strip(), back.strip()])
    return cards
`, prog = R`
def progress(total, left):
    return f"{total - left} of {total} learned"
`;
  const s1 = deck + show + R`
print(show(deck[0], False))
print(show(deck[0], True))
`, s2 = deck + show + mark + R`
print(mark(deck, False))
print(mark(deck, True))
print(deck)
`, text = R`
text = """dog; aso
cat; pusa
this line has no answer
sun; araw"""
`, s3 = (show + mark + read).trimStart() + text + R`
deck = read_cards(text)
print(deck)
`, s4 = 'import random\n\n' + (show + mark + read + prog).trimStart() + text + R`
deck = read_cards(text)
random.shuffle(deck)
total = len(deck)
seen = []
while deck:
    word = show(deck[0], False)
    known = word in seen
    seen.append(word)
    left = mark(deck, known)
    print(word, "-", progress(total, left))
`;
  const row = (L, c = []) => L.map((t, i) => n(t, t, 20 + i * 24, 40, c[i] || '', 20));
  PROJECTS.push({
    id: 'flashcards', name: 'Flashcards', after: 19, idea: true,
    intro: 'Study words with cards that turn. Cards you do not know come back later. At the end you get a real window with buttons.',
    open: 'You learn words faster when the difficult ones come back more often. That is the secret of flashcards. First we build the thinking part, which we can test here. The finished program then puts it in a window.',
    demo: { code: 'deck = ["dog", "cat", "sun"]\ncard = deck.pop(0)\ndeck.append(card)\nprint(deck)\ncard = deck.pop(0)\nprint(deck)', steps: [
      s(1, 'Three cards are in the deck. The first one is on top.', [n('h', 'top of the deck', 20, 20, 'lab'), ...row(['dog', 'cat', 'sun'], ['hot'])]),
      s(2, 'pop(0) takes the first card out of the deck.', [n('h', 'top of the deck', 20, 20, 'lab'), n('dog', 'dog', 50, 76, 'hot', 20), n('cat', 'cat', 20, 40, '', 20), n('sun', 'sun', 44, 40, '', 20)]),
      s([3, 4], 'You did not know dog, so append() puts it at the end. It will come back.', [n('h', 'top of the deck', 20, 20, 'lab'), ...row(['cat', 'sun', 'dog'], ['', '', 'bad'])], "['cat', 'sun', 'dog']"),
      s([5, 6], 'You knew cat, so it does not go back. When the deck is empty, you know every card.', [n('h', 'top of the deck', 20, 20, 'lab'), ...row(['sun', 'dog']), n('cat', 'cat', 50, 76, 'good', 20)], "['cat', 'sun', 'dog']\n['sun', 'dog']")
    ] },
    start: deck + '\ndef show(card, turned):\n    # your code here\n    pass\n\nprint(show(deck[0], False))\nprint(show(deck[0], True))\n',
    steps: [
      { t: 'Show one side', text: 'A card is a small list with two texts: the front and the back. The sample cards go from English to Filipino, but you can use any subject.', do: 'Finish the function show(card, turned). If turned is True, it returns the back of the card. Otherwise it returns the front.', hint: 'card[0] is the front and card[1] is the back. Use if turned: and return, not print.', sol: s1,
        check: R`f=ns.get("show"); assert callable(f), "Keep a function called show."
r=f(["one","two"],False); assert r is not None, "show returned nothing. Use return instead of print."
assert r=="one", "When turned is False, show should return the front. It returned %r." % (r,)
r=f(["one","two"],True); assert r=="two", "When turned is True, show should return the back. It returned %r." % (r,)` },
      { t: 'Bring back the hard cards', text: 'After each card, the learner says whether they knew it. A known card leaves the deck. An unknown card goes to the end. The animation above step 1 shows this.', do: 'Write a function mark(deck, known). It takes the first card out of the deck. If known is False, it puts the card back at the end. It returns the number of cards that are left.', hint: 'card = deck.pop(0) takes the first card. Then if not known: deck.append(card). Finish with return len(deck).', sol: s2,
        check: R`f=ns.get("mark"); assert callable(f), "Write a function called mark."
d=[["a","1"],["b","2"],["c","3"]]; r=f(d,False)
assert d==[["b","2"],["c","3"],["a","1"]], "A card you did not know should move to the end. The deck became %r." % (d,)
assert r==3, "mark should return the number of cards that are left, 3. It returned %r." % (r,)
r=f(d,True); assert d==[["c","3"],["a","1"]], "A card you knew should leave the deck. The deck became %r." % (d,)
assert r==2, "mark should return 2 now. It returned %r." % (r,)
d=[["a","1"]]; assert f(d,True)==0 and d==[], "After the last known card, the deck should be empty."` },
      { t: 'Read cards from text', text: 'Nobody wants to type Python lists for a hundred words. A simple text with one card on each line is easier. The front and the back are separated by a semicolon.', code: 'front, back = "dog; aso".split(";", 1)\nprint(front)\nprint(back.strip())', do: 'Write a function read_cards(text) that returns a list of cards. Skip every line that has no semicolon, or where the front or the back is empty. Remove spaces at the ends. Cut only at the first semicolon, so an answer may contain another one. Then make deck from a text with at least three cards.', hint: 'Loop over text.splitlines(). Use continue to skip a line without a semicolon. split(";", 1) cuts only at the first semicolon, so the answer may contain another one.', sol: s3,
        check: R`f=ns.get("read_cards"); assert callable(f), "Write a function called read_cards."
try: r=f("dog; aso\n\nno answer\n ;x\ny; \nsun ;araw; init")
except ValueError: raise AssertionError("Some lines stop the program. Skip lines without a semicolon, and use split(';', 1).")
assert r is not None, "read_cards returned nothing. Return the list after the loop."
r=[list(x) for x in r]
assert ["dog","aso"] in r, "The line dog; aso should become ['dog', 'aso'], without extra spaces. You get %r." % (r,)
assert ["sun","araw; init"] in r, "Cut only at the first semicolon, with split(';', 1). You get %r." % (r,)
assert len(r)==2, "Lines without a front or a back should be skipped. You get %r." % (r,)
assert f("")==[], "An empty text should give an empty list."
d=ns.get("deck"); assert isinstance(d,list) and len(d)>=3, "Make deck with read_cards, from a text with at least three cards."` },
      { t: 'Play a full round', text: 'Now we test the whole game without a window. A pretend learner does not know a card the first time and knows it the second time. If the loop ends, the game works. The window in the finished program uses these same functions.', code: 'import random\nwords = ["a", "b", "c"]\nrandom.shuffle(words)\nprint(sorted(words))', do: 'Write a function progress(total, left) that returns text such as 1 of 3 learned. Shuffle the deck, and store the number of cards in total. Then use a while loop that runs until the deck is empty. In each round, mark the first card as known only if it was seen before, and print the progress.', hint: 'Keep a list seen = []. In the loop, known = word in seen, then seen.append(word), then left = mark(deck, known). Store total = len(deck) before the loop starts.', sol: s4,
        check: R`f=ns.get("progress"); assert callable(f), "Write a function called progress."
assert f(3,2)=="1 of 3 learned", "progress(3, 2) should return: 1 of 3 learned. It returned %r." % (f(3,2),)
assert f(5,0)=="5 of 5 learned", "progress(5, 0) should return: 5 of 5 learned. It returned %r." % (f(5,0),)
assert "shuffle" in src, "Shuffle the deck with random.shuffle(deck)."
d=ns.get("deck"); assert d==[], "At the end of the round, the deck should be empty. It still holds %r." % (d,)
t=ns.get("total"); assert isinstance(t,int) and t>=3, "Store the number of cards in total before the loop starts."
assert "%d of %d learned"%(t,t) in out, "Print the progress in every round. The last line should say %d of %d learned." % (t,t)
assert out.count("0 of %d learned"%t)>=t, "The first time, no card is known yet. Mark a card as known only if it was seen before."` }
    ],
    pc: { file: 'flashcards.py', q: 'The flashcards in a real window. It uses the same functions that you wrote, and only the window is new.', after: 'A window opens. The cards are in cards.txt, in the folder where the program is. Open that file in Notepad, write one card on each line, such as dog; aso, and start the program again.', ideas: 'Use the space bar to turn a card, or count how many tries each card needed.', code: R`# Flashcards in a window. The cards come from cards.txt. It uses only what comes with Python.
import random
import tkinter as tk
from pathlib import Path

FILE = Path(__file__).with_name("cards.txt")
SAMPLE = """dog; aso
cat; pusa
sun; araw
water; tubig
house; bahay
"""


# The thinking part. It knows nothing about the window.
def show(card, turned):
    return card[1] if turned else card[0]


def mark(deck, known):
    card = deck.pop(0)
    if not known:
        deck.append(card)
    return len(deck)


def read_cards(text):
    cards = []
    for line in text.splitlines():
        if ";" not in line:
            continue
        front, back = line.split(";", 1)
        if front.strip() and back.strip():
            cards.append([front.strip(), back.strip()])
    return cards


def progress(total, left):
    return f"{total - left} of {total} learned"


# The window. Each button is connected to one method.
class App:
    def __init__(self, window, cards):
        self.cards = cards
        window.title("Flashcards")
        self.card = tk.Label(window, font=("Segoe UI", 28), width=18, height=3, wraplength=420, bg="white", fg="black")
        self.card.pack(padx=16, pady=16)
        self.status = tk.Label(window, font=("Segoe UI", 12))
        self.status.pack()
        row = tk.Frame(window)
        row.pack(pady=12)
        self.turn_button = tk.Button(row, text="Turn the card", font=("Segoe UI", 12), command=self.turn)
        self.no_button = tk.Button(row, text="Not yet", font=("Segoe UI", 12), command=lambda: self.answer(False))
        self.yes_button = tk.Button(row, text="I knew it", font=("Segoe UI", 12), command=lambda: self.answer(True))
        for button in (self.turn_button, self.no_button, self.yes_button):
            button.pack(side="left", padx=4)
        tk.Button(window, text="Start again", command=self.restart).pack(pady=(0, 12))
        self.restart()

    def restart(self):
        self.deck = self.cards[:]
        random.shuffle(self.deck)
        self.turned = False
        self.refresh()

    def turn(self):
        self.turned = not self.turned
        self.refresh()

    def answer(self, known):
        mark(self.deck, known)
        self.turned = False
        self.refresh()

    def refresh(self):
        done = not self.deck
        self.card.config(text="You know every card!" if done else show(self.deck[0], self.turned))
        self.status.config(text=progress(len(self.cards), len(self.deck)))
        self.turn_button.config(state="disabled" if done else "normal")
        after_turning = "normal" if self.turned and not done else "disabled"  # look at the answer first
        self.no_button.config(state=after_turning)
        self.yes_button.config(state=after_turning)


def main():
    if not FILE.exists():
        FILE.write_text(SAMPLE, encoding="utf-8")
    try:
        text = FILE.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError:
        text = FILE.read_text(encoding="cp1252")
    cards = read_cards(text)
    if not cards:
        raise SystemExit("cards.txt has no cards yet. Write one on each line, such as dog; aso")
    window = tk.Tk()
    App(window, cards)
    window.mainloop()


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- INVENTORY LIST ---------- */
{
  const imp = 'from openpyxl import Workbook\n', imp2 = 'from openpyxl import Workbook, load_workbook\n';
  const save = R`
def save(stock):
    book = Workbook()
    sheet = book.active
    sheet.append(["Item", "Quantity"])
    for item, quantity in stock.items():
        sheet.append([item, quantity])
    book.save("stock.xlsx")
`, load = R`
def load():
    sheet = load_workbook("stock.xlsx").active
    stock = {}
    for item, quantity in sheet.iter_rows(min_row=2, max_col=2, values_only=True):
        if item is not None and quantity is not None:
            stock[item] = quantity
    return stock
`, change = R`
def change(stock, item, amount):
    new = stock.get(item, 0) + amount
    if new < 0:
        return False
    stock[item] = new
    return True
`, rep = R`
def report(stock, limit=10):
    book = Workbook()
    sheet = book.active
    sheet.title = "Stock"
    sheet.append(["Item", "Quantity"])
    order = book.create_sheet("To order")
    order.append(["Item", "Quantity"])
    for item, quantity in stock.items():
        sheet.append([item, quantity])
        if quantity < limit:
            order.append([item, quantity])
    for page in book:
        page["A1"].font = Font(bold=True)
        page["B1"].font = Font(bold=True)
    book.save("report.xlsx")
`, st = '\nstock = {"Pen": 4, "Bag": 25, "Glue": 7}\n';
  const s1 = imp + save + st + 'save(stock)\nprint("Saved")\n', s2 = imp2 + save + load + st + 'save(stock)\nprint(load())\n',
    s3 = imp2 + save + load + change + st + R`print(change(stock, "Pen", 20))
print(change(stock, "Bag", -30))
print(change(stock, "Book", 12))
print(stock)
save(stock)
`, s4 = imp2 + 'from openpyxl.styles import Font\n' + save + load + change + rep + st + R`change(stock, "Bag", -20)
save(stock)
report(stock)
print("Report saved")
`;
  const it = (c = []) => ['Pen: 4', 'Bag: 25', 'Glue: 7'].map((t, i) => n('i' + i, t, 24, 26 + i * 22, c[i] || '', 32)), low = L => [n('h', 'low', 74, 10, 'lab'), ...L.map((t, i) => n('w' + i, t, 74, 26 + i * 22, 'good', 28))];
  PROJECTS.push({
    id: 'stocklist', name: 'Inventory list', after: 20, idea: true,
    intro: 'Keep a list of items in Excel, add and remove stock, and get a report of everything that is running low.',
    open: 'A shop, a classroom or a kitchen has the same problem. You notice that something is finished only when you need it. In this tutorial, Python counts for you and warns you in time.',
    demo: { code: 'stock = {"Pen": 4, "Bag": 25, "Glue": 7}\nlow = []\nfor item, quantity in stock.items():\n    if quantity < 10:\n        low.append(item)\nprint(low)', steps: [
      s([1, 2], 'The dictionary holds the quantity of each item. The list of low items is empty.', [...it(), ...low([])]),
      s([3, 4, 5], 'There are 4 pens. That is below 10, so Pen goes into the list.', [...it(['hot']), ...low(['Pen'])]),
      s([3, 4], 'There are 25 bags. That is enough, so nothing happens.', [...it(['', 'hot']), ...low(['Pen'])]),
      s([3, 4, 5], 'There are 7 glue sticks, so Glue is added too.', [...it(['', '', 'hot']), ...low(['Pen', 'Glue'])]),
      s(6, 'This list is your shopping list. In the project it becomes a page in an Excel file.', [...it(), ...low(['Pen', 'Glue'])], "['Pen', 'Glue']")
    ] },
    start: imp + '\ndef save(stock):\n    # your code here\n    pass\n' + st + 'save(stock)\nprint("Saved")\n',
    steps: [
      { t: 'Save to Excel', text: 'In Python, a dictionary is a handy way to keep quantities. In the office, people want an Excel file. So we write one row for each item.', do: 'Finish the function save(stock). It makes a workbook with the headings Item and Quantity, writes one row for each item, and saves it as stock.xlsx.', hint: 'Make book = Workbook() and sheet = book.active. Use sheet.append(["Item", "Quantity"]) for the headings, and sheet.append([item, quantity]) in a loop over stock.items().', sol: s1,
        check: R`import os
from openpyxl import load_workbook
f=ns.get("save"); assert callable(f), "Keep a function called save."
if os.path.exists("stock.xlsx"): os.remove("stock.xlsx")
f({"Cup":3,"Tea":8}); assert os.path.exists("stock.xlsx"), "save should write a file named stock.xlsx."
R=[tuple(r) for r in load_workbook("stock.xlsx").active.iter_rows(values_only=True)]
assert R and [str(x).strip().lower() for x in R[0][:2]]==["item","quantity"], "The first row should hold the headings Item and Quantity. It holds %r." % (R[0] if R else None,)
assert [r[:2] for r in R[1:]]==[("Cup",3),("Tea",8)], "Below the headings there should be one row for each item. Your rows are %r." % (R[1:],)` },
      { t: 'Read it back', text: 'Next week you want to continue with the same file. Reading is the opposite of saving: skip the headings, and put every row in a dictionary.', code: 'from openpyxl import Workbook\nsheet = Workbook().active\nsheet.append(["Item", "Quantity"])\nsheet.append(["Pen", 4])\nfor item, quantity in sheet.iter_rows(min_row=2, max_col=2, values_only=True):\n    print(item, quantity)', do: 'Write a function load() that reads stock.xlsx and returns a dictionary with the quantity of each item. Skip rows that are empty. Print what load() returns.', hint: 'Import load_workbook and open the file with load_workbook("stock.xlsx").active. Loop as in the example, and check that item and quantity are not None before you store them.', sol: s2,
        check: R`from openpyxl import load_workbook
f=ns.get("load"); s=ns.get("save"); assert callable(f), "Write a function called load."
s({"Cup":3,"Tea":0}); r=f(); assert isinstance(r,dict), "load should return a dictionary. It returned %r." % (r,)
assert "Item" not in r, "Skip the headings: start reading at row 2."
assert r=={"Cup":3,"Tea":0}, "After saving Cup 3 and Tea 0, load should return the same. It returned %r. A quantity of 0 is a real value." % (r,)
b=load_workbook("stock.xlsx"); b.active.append([None,None]); b.active.append(["Jam",2]); b.save("stock.xlsx")
assert f()=={"Cup":3,"Tea":0,"Jam":2}, "Skip empty rows, but keep reading after them. load returned %r." % (f(),)` },
      { t: 'Add and remove stock', text: 'Things come in, and things go out. But you can never have fewer than zero pens. The function refuses such a change and reports whether it worked.', do: 'Write a function change(stock, item, amount). A positive amount adds stock, and a negative amount removes it. If the result would be below 0, change nothing and return False. Otherwise store the new quantity and return True. An item that is new starts at 0.', hint: 'First calculate new = stock.get(item, 0) + amount. If new < 0, return False. Then set stock[item] = new and return True.', sol: s3,
        check: R`f=ns.get("change"); assert callable(f), "Write a function called change."
d={"Cup":3}
r=f(d,"Cup",5); assert d["Cup"]==8, "3 cups plus 5 should be 8. It became %r." % (d["Cup"],)
assert r is True, "change should return True when it worked. It returned %r." % (r,)
r=f(d,"Cup",-8); assert d["Cup"]==0 and r is True, "Taking away all 8 cups should work and leave 0."
r=f(d,"Cup",-1); assert r is False, "Taking away more than there is should return False. It returned %r." % (r,)
assert d["Cup"]==0, "When there is not enough, nothing should change."
assert f(d,"Tea",4) is True and d.get("Tea")==4, "A new item should start at 0, so adding 4 gives 4."
assert f(d,"Jam",-2) is False and "Jam" not in d, "You cannot take away something that is not there."` },
      { t: 'Make the report', text: 'One Excel file can have several pages, called sheets. The first sheet shows everything, and the second one shows only what you must order. Bold headings make it easier to read.', code: 'from openpyxl import Workbook\nfrom openpyxl.styles import Font\nbook = Workbook()\nextra = book.create_sheet("To order")\nextra["A1"] = "Item"\nextra["A1"].font = Font(bold=True)\nprint(book.sheetnames)', do: 'Write a function report(stock, limit=10) that saves report.xlsx with two sheets, named Stock and To order. Both have the headings Item and Quantity in bold. Stock shows every item, and To order shows only the items with a quantity below limit.', hint: 'Set sheet.title = "Stock" for the first sheet, and use book.create_sheet("To order") for the second. In the loop, append every item to the first sheet, and use an if for the second one.', sol: s4,
        check: R`import os
from openpyxl import load_workbook
f=ns.get("report"); assert callable(f), "Write a function called report."
if os.path.exists("report.xlsx"): os.remove("report.xlsx")
f({"Cup":3,"Tea":10,"Jam":50}); assert os.path.exists("report.xlsx"), "report should save a file named report.xlsx."
b=load_workbook("report.xlsx"); assert b.sheetnames==["Stock","To order"], "The sheets should be named Stock and To order. Yours are %r." % (b.sheetnames,)
g=lambda k:[tuple(r[:2]) for r in b[k].iter_rows(min_row=2,values_only=True)]
assert g("Stock")==[("Cup",3),("Tea",10),("Jam",50)], "The sheet Stock should show every item. It shows %r." % (g("Stock"),)
assert g("To order")==[("Cup",3)], "With a limit of 10, only Cup should be in To order. A quantity of exactly 10 is enough. It shows %r." % (g("To order"),)
for k in b.sheetnames:
    assert str(b[k]["A1"].value).lower()=="item" and str(b[k]["B1"].value).lower()=="quantity", "Both sheets need the headings Item and Quantity."
    assert b[k]["A1"].font.b and b[k]["B1"].font.b, "Make the headings bold on both sheets, with Font(bold=True)."
f({"Cup":3,"Tea":10},limit=2); b=load_workbook("report.xlsx"); assert b["To order"].max_row==1, "Use the parameter limit instead of the number 10."` }
    ],
    pc: { file: 'inventory.py', install: 'python -m pip install openpyxl', q: 'The same inventory with a menu. It keeps everything in stock.xlsx, which you can also open in Excel.', after: 'A menu appears in the same window. You can change stock.xlsx in Excel at any time, but save and close it before you go on here. The program keeps only the item names and quantities, so put notes, colours and extra sheets in another file.', ideas: 'Add the price of each item and show what your stock is worth, or give every item its own limit.', code: R`# Keeps an inventory in an Excel file. Close the file in Excel while this program is running.
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font

FOLDER = Path(__file__).parent
STOCK = FOLDER / "stock.xlsx"
REPORT = FOLDER / "report.xlsx"
LIMIT = 10


def write(path, sheets):
    """Saves a workbook. sheets is a dictionary: the name of each sheet and its rows."""
    book = Workbook()
    book.remove(book.active)
    for name, rows in sheets.items():
        sheet = book.create_sheet(name)
        sheet.append(["Item", "Quantity"])
        for row in rows:
            sheet.append(row)
        sheet["A1"].font = sheet["B1"].font = Font(bold=True)
        sheet.column_dimensions["A"].width = 30
    try:
        book.save(path)
        return True
    except PermissionError:
        print(f"{path.name} is open in Excel. Close it and try again.")
        return False


def load():
    """Reads the file again each time, so changes made in Excel are never lost."""
    if not STOCK.exists():
        return {}
    try:
        book = load_workbook(STOCK, data_only=True)
    except PermissionError:
        raise SystemExit("stock.xlsx is open in Excel. Close it, then start this program again.")
    # Saving writes the whole file, so stop when it holds anything that this program would delete.
    if book.sheetnames != ["Stock"]:
        raise SystemExit("stock.xlsx must have only one sheet, and its name must be Stock. Rename the sheet, or move the other sheets to another file.")
    sheet = book["Stock"]
    if any(value is not None for row in sheet.iter_rows(min_col=3, values_only=True) for value in row):
        raise SystemExit("stock.xlsx has something next to the two columns. Move it to another file first.")
    stock = {}
    for number, (item, quantity) in enumerate(sheet.iter_rows(min_row=2, max_col=2, values_only=True), start=2):
        if item is None and quantity is None:
            continue
        if item is None or isinstance(quantity, bool) or not isinstance(quantity, (int, float)) or quantity != int(quantity) or quantity < 0:
            raise SystemExit(f"Please correct row {number} in stock.xlsx. It needs an item and a whole number of 0 or more.")
        name = str(item).strip()
        if name in stock:
            raise SystemExit(f"{name} is in stock.xlsx twice. Keep one row for each item.")
        stock[name] = int(quantity)
    return stock


def find(stock, text):
    """Finds an item even when the capital letters are different."""
    for item in stock:
        if item.lower() == text.lower():
            return item
    return text


def change(stock, item, amount):
    new = stock.get(item, 0) + amount
    if new < 0:
        return False
    stock[item] = new
    return True


def ask_change(sign):
    stock = load()
    item = find(stock, input("Item: ").strip())
    if not item:
        print("Type the name of an item.")
        return
    try:
        amount = int(input("How many? "))
    except ValueError:
        amount = 0
    if amount <= 0:
        print("Type a whole number above 0.")
        return
    if not change(stock, item, sign * amount):
        print(f"There are only {stock.get(item, 0)} of {item}.")
    elif write(STOCK, {"Stock": stock.items()}):
        print(f"{item}: {stock[item]}")


def main():
    print(f"Inventory. {len(load())} items.")
    while True:
        print("\n1 Show   2 Add stock   3 Take stock   4 Excel report   5 Stop")
        choice = input("Your choice: ").strip()
        if choice == "1":
            stock = load()
            for item, quantity in sorted(stock.items()):
                print(f"{item:<30}{quantity:>6}{'   order soon' if quantity < LIMIT else ''}")
            if not stock:
                print("There are no items yet.")
        elif choice == "2":
            ask_change(1)
        elif choice == "3":
            ask_change(-1)
        elif choice == "4":
            stock = load()
            low = [(item, quantity) for item, quantity in stock.items() if quantity < LIMIT]
            if write(REPORT, {"Stock": stock.items(), "To order": low}):
                print(f"Saved report.xlsx. Items to order: {len(low)}")
        elif choice == "5":
            break
        else:
            print("Type a number from 1 to 5.")


if __name__ == "__main__":
    main()
` }
  });
}

/* ---------- PHOTO ORGANIZER ---------- */
{
  const make = R`import os
from datetime import datetime
from pathlib import Path

# These lines make a practice folder with pretend photos. Leave them as they are.
folder = Path("photos")
folder.mkdir()
for name, day in [("beach.jpg", "2027-01-10"), ("cat.PNG", "2027-01-22"), ("dog.jpg", "2027-02-03"),
                  ("img_7.JPG", "2027-02-14"), ("notes.txt", "2027-02-15")]:
    file = folder / name
    file.write_text(name)
    moment = datetime.fromisoformat(day + " 12:00").timestamp()
    os.utime(file, (moment, moment))
`;
  const find = R`
TYPES = [".jpg", ".jpeg", ".png"]

def find_photos(folder):
    photos = []
    for file in sorted(folder.iterdir()):
        if file.suffix.lower() in TYPES:
            photos.append(file)
    return photos
`, month = R`
def month_of(file):
    moment = datetime.fromtimestamp(file.stat().st_mtime)
    return moment.strftime("%Y-%m")
`, plan = R`
def make_plan(photos):
    plan = []
    for i, file in enumerate(photos, start=1):
        name = f"photo_{i:03}{file.suffix.lower()}"
        plan.append([file, Path("sorted") / month_of(file) / name])
    return plan
`, copy = R`
def copy_all(plan):
    copied = 0
    for file, target in plan:
        if target.exists():
            print("Skipped, it already exists:", target)
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(file, target)
        copied += 1
    return copied
`;
  const s1 = make + find + R`
photos = find_photos(folder)
for file in photos:
    print(file.name)
`, s2 = make + find + month + R`
photos = find_photos(folder)
for file in photos:
    print(file.name, month_of(file))
`, s3 = make + find + month + plan + R`
photos = find_photos(folder)
plan = make_plan(photos)
for file, target in plan:
    print("would copy", file.name, "to", target)
`, s4 = make.replace('import os\n', 'import os\nimport shutil\n') + find + month + plan + copy + R`
photos = find_photos(folder)
plan = make_plan(photos)
print("Copied:", copy_all(plan))
print("Copied the second time:", copy_all(plan))
`;
  const F = (c = []) => [n('ho', 'your files', 24, 14, 'lab'), n('f1', 'beach.jpg', 24, 36, c[0] || '', 34), n('f2', 'cat.png', 24, 62, c[1] || '', 34)], T = (k, c = '') => [n('hn', 'new names', 74, 14, 'lab'), ...(k ? [n('t1', 'photo_001.jpg', 74, 36, k === 1 ? c : '', 40)] : []), ...(k > 1 ? [n('t2', 'photo_002.png', 74, 62, c, 40)] : [])];
  PROJECTS.push({
    id: 'photos', name: 'Photo organizer', after: 21, idea: true,
    intro: 'Sort a messy folder of photos into one folder for each month, with tidy names. The program only makes copies, so your own photos stay safe.',
    open: 'Hundreds of photos in one folder, with names that mean nothing. You could sort them by hand for a whole evening. In this tutorial we let Python do it, and we do it carefully, because photos cannot be replaced.',
    demo: { code: 'files = ["beach.jpg", "cat.png"]\nfor i, name in enumerate(files, start=1):\n    ending = name.split(".")[-1]\n    print(name, "to", f"photo_{i:03}.{ending}")', steps: [
      s(1, 'Two photos with different names. We want tidy names with a number.', [...F(), ...T(0)]),
      s([2, 3], 'enumerate() gives us the number 1, and we keep the ending jpg.', [...F(['hot']), ...T(0)]),
      s(4, 'The new name is ready. Nothing is renamed yet, because we only print the plan.', [...F(['hot']), ...T(1, 'good')], 'beach.jpg to photo_001.jpg', [['a', 42, 36, 53, 36, 'hotline']]),
      s([2, 3, 4], 'The second photo gets number 2 and keeps its own ending, png.', [...F(['', 'hot']), ...T(2, 'good')], 'beach.jpg to photo_001.jpg\ncat.png to photo_002.png', [['a', 42, 36, 53, 36], ['b', 42, 62, 53, 62, 'hotline']])
    ] },
    start: make + '\n# find the photos here\n',
    steps: [
      { t: 'Find the photos', text: 'A folder holds more than photos, so we look at the ending of each file. Cameras often write JPG in capital letters. That is why we make the ending lower case before we compare it.', code: 'from pathlib import Path\nprint(Path("IMG_7.JPG").suffix.lower())', do: 'Write a function find_photos(folder) that returns a sorted list of the files that end in .jpg, .jpeg or .png, in small or capital letters. Store the result in photos and print the names.', hint: 'Loop over sorted(folder.iterdir()). Add a file to the list if file.suffix.lower() is in [".jpg", ".jpeg", ".png"].', sol: s1,
        check: R`from pathlib import Path
import tempfile
f=ns.get("find_photos"); assert callable(f), "Write a function called find_photos."
r=f(ns["folder"]); assert r is not None, "find_photos returned nothing. Return the list after the loop."
N=[Path(x).name for x in r]; assert "notes.txt" not in N, "notes.txt is not a photo."
assert "cat.PNG" in N and "img_7.JPG" in N, "Endings in capital letters count too. Use suffix.lower()."
assert N==["beach.jpg","cat.PNG","dog.jpg","img_7.JPG"], "find_photos should return the four photos in order. It returned %s." % N
d=Path(tempfile.mkdtemp()); (d/"b.jpeg").write_text("x"); (d/"a.gif").write_text("x")
assert [Path(x).name for x in f(d)]==["b.jpeg"], "The function should look in the folder it receives, and accept .jpeg too."
assert "beach.jpg" in out, "Print the names of the photos."` },
      { t: 'Find the month', text: 'Every file remembers when it was last changed. For a photo, that is often the day you took it, but editing or downloading a photo can change the date. The number st_mtime counts seconds, and datetime turns it into a real date.', code: 'from datetime import datetime\nday = datetime(2027, 3, 9)\nprint(day.strftime("%Y-%m"))', do: 'Write a function month_of(file) that returns the month when the file was last changed, as text such as 2027-01. Print the name and the month of each photo.', hint: 'datetime.fromtimestamp(file.stat().st_mtime) gives the date. Then use .strftime("%Y-%m").', sol: s2,
        check: R`f=ns.get("month_of"); assert callable(f), "Write a function called month_of."
F=ns["folder"]
for a,w in [("beach.jpg","2027-01"),("dog.jpg","2027-02")]:
    r=f(F/a); assert r==w, "%s was changed in %s, but month_of returned %r." % (a,w,r)
assert "2027-02" in out, "Print the name and the month of each photo."` },
      { t: 'Make a plan', text: 'Never let a new script touch your files at once. First we make a plan: a list with every photo and the place where its copy should go. Then we read the plan and check it.', do: 'Write a function make_plan(photos). It returns a list of pairs: the photo, and its new path. The path is the folder sorted, then the month, then a name such as photo_001.jpg with a small ending. Number all the photos 1, 2, 3 and so on, without starting again each month. Print the plan, but do not copy anything yet.', hint: 'Use enumerate(photos, start=1). The new name is f"photo_{i:03}{file.suffix.lower()}", and the path is Path("sorted") / month_of(file) / name.', sol: s3,
        check: R`from pathlib import Path
f=ns.get("make_plan"); assert callable(f), "Write a function called make_plan."
r=f(ns["find_photos"](ns["folder"])); assert isinstance(r,(list,tuple)) and len(r)==4, "make_plan should return a list with 4 pairs."
assert all(len(x)==2 for x in r), "Each part of the plan should be a pair: the photo and its new path."
T=[Path(x[1]).as_posix() for x in r]; W=["sorted/2027-01/photo_001.jpg","sorted/2027-01/photo_002.png","sorted/2027-02/photo_003.jpg","sorted/2027-02/photo_004.jpg"]
for t,w in zip(T,W): assert t==w, "This new path should be %s, but it is %s." % (w,t)
assert Path(r[0][0]).name=="beach.jpg", "The first part of each pair should be the photo itself."
assert not Path("sorted").exists(), "Do not make or copy anything yet. This step only prints the plan."
assert len(list(ns["folder"].iterdir()))==5, "The photos folder should not change."
assert "photo_001.jpg" in out, "Print the plan, so that you can check it."` },
      { t: 'Copy safely', text: 'The plan looks right, so now we copy. The original photos stay where they are. If a file with the new name already exists, we skip it, because copying would replace it.', code: 'import shutil\nfrom pathlib import Path\nPath("a.txt").write_text("hello")\nPath("new").mkdir(parents=True, exist_ok=True)\nshutil.copy2("a.txt", Path("new") / "b.txt")\nprint(Path("new/b.txt").exists())', do: 'Write a function copy_all(plan) that makes the folders it needs and copies each photo to its new path. It never replaces a file that exists. It returns the number of photos it copied. Call it two times. The second time it should copy 0.', hint: 'For each pair, check target.exists() first and use continue to skip it. Then use target.parent.mkdir(parents=True, exist_ok=True) and shutil.copy2(file, target).', sol: s4,
        check: R`from pathlib import Path
import shutil
f=ns.get("copy_all"); assert callable(f), "Write a function called copy_all."
F=ns["folder"]; assert len(list(F.iterdir()))==5, "The original photos should stay in their folder. Copy them, do not move them."
if Path("sorted").exists(): shutil.rmtree("sorted")
p=ns["make_plan"](ns["find_photos"](F)); r=f(p)
assert r==4, "copy_all should return the number of copied photos, 4. It returned %r." % (r,)
for a,t in p: assert Path(t).exists() and Path(t).read_text()==Path(a).read_text(), "%s was not copied correctly." % Path(a).name
t=Path(p[0][1]); t.write_text("mine"); r=f(p)
assert t.read_text()=="mine", "copy_all replaced a file that was already there. Check target.exists() first."
assert r==0, "The second time, nothing should be copied, so it should return 0. It returned %r." % (r,)
assert len(list(F.iterdir()))==5, "The original photos should stay in their folder."` }
    ],
    pc: { file: 'photo_organizer.py', q: 'The organizer for your own photos. It shows you the plan first, and it copies only after you say yes.', after: 'Paste the path of a photo folder. The copies go to a new folder next to it, with the word sorted at the end. Your own photos are never moved, renamed or deleted. The copies need as much disk space as the photos.', ideas: 'Look inside the folders in your folder too, or sort by year first. A library named Pillow can read the day a photo was really taken.', code: R`# Copies photos into one folder for each month. It never changes the original photos.
import shutil
from datetime import datetime
from pathlib import Path

TYPES = [".jpg", ".jpeg", ".png", ".heic", ".gif", ".webp"]


def find_photos(folder):
    return sorted(file for file in folder.iterdir() if file.is_file() and file.suffix.lower() in TYPES)


def month_of(file):
    return datetime.fromtimestamp(file.stat().st_mtime).strftime("%Y-%m")


def make_plan(photos, goal):
    plan = []
    for i, file in enumerate(photos, start=1):
        plan.append((file, goal / month_of(file) / f"photo_{i:03}{file.suffix.lower()}"))
    return plan


def copy_all(plan):
    copied = 0
    failed = []
    for file, target in plan:
        if target.exists():
            print("Skipped, it already exists:", target)
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        try:
            shutil.copy2(file, target)
            copied += 1
        except OSError as problem:  # for example an online file that cannot be downloaded
            target.unlink(missing_ok=True)  # remove a half finished copy
            failed.append(f"{file.name}: {problem.strerror or problem}")
    return copied, failed


def main():
    typed = input("Folder with photos: ").strip().strip('"')
    folder = Path(typed)
    if not typed or not folder.is_dir():
        print("I cannot find that folder.")
        return
    folder = folder.resolve()
    if not folder.name:
        print("Choose a folder, not a whole drive.")
        return
    goal = folder.with_name(folder.name + " sorted")
    if goal.exists():
        print("This folder already exists:", goal)
        print("Rename or move it first, so that old and new copies do not mix.")
        return
    photos = find_photos(folder)
    if not photos:
        print("There are no photos in that folder.")
        return

    plan = make_plan(photos, goal)
    size = sum(file.stat().st_size for file in photos)
    for file, target in plan[:10]:
        print(f"{file.name}  to  {target.parent.name}/{target.name}")
    if len(plan) > 10:
        print(f"... and {len(plan) - 10} more")
    print(f"\n{len(plan)} photos, {size / 1_000_000:,.1f} MB. The copies go to: {goal}")
    if shutil.disk_usage(folder).free < size * 1.1:
        print("There is not enough free space on this drive.")
        return
    if input("Copy them now? Type yes: ").strip().lower() != "yes":
        print("Nothing was copied.")
        return
    copied, failed = copy_all(plan)
    print("Copied:", copied)
    if failed:
        print("These photos were not copied. The originals are still in your folder:")
        for line in failed:
            print("  " + line)


if __name__ == "__main__":
    main()
` }
  });
}
