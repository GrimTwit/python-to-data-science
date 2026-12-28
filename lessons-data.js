// Lessons 13 and 14: combining tables, and dates. They are placed after Data cleaning (lesson 12).
{
const PD = 'import pandas as pd\n';

/* ---------- 13 COMBINING TABLES ---------- */
const Y = i => 22 + i * 12, RY = i => 70 + i * 12;
const heads = [n('h1', 'id', 10, 9, 'lab'), n('h2', 'name', 29, 9, 'lab'), n('h3', 'id', 66, 9, 'lab'), n('h4', 'score', 87, 9, 'lab')];
const left = (hot = {}) => [[1, 'Ana'], [2, 'Ben'], [3, 'Carla']].flatMap(([id, t], i) => [n('l' + i, id, 10, Y(i), hot[i] || '', 11), n('n' + i, t, 29, Y(i), hot[i] || '', 21)]);
const right = (hot = {}) => [[1, 90], [3, 80], [4, 70]].flatMap(([id, t], i) => [n('r' + i, id, 66, Y(i), hot[i] || '', 11), n('s' + i, t, 87, Y(i), hot[i] || '', 15)]);
const res = rows => [n('hr', 'result', 12, 58, 'lab'), ...rows.flatMap(([id, t, v, c = 'good'], i) => [n('a' + i, id, 32, RY(i), c === 'bad' ? '' : c, 11), n('b' + i, t, 51, RY(i), c === 'bad' ? '' : c, 21), n('c' + i, v, 73, RY(i), c, 15)])];
const link = (id, a, b) => [id, 40, Y(a), 60, Y(b), 'hotline'];
const combine = {
  name: 'Combining tables', title: 'Merge joins two tables', stage: 'Data science',
  intro: 'Real information is often split. One file has the names of the students, and another has their scores. merge() puts them together by matching a column that both tables share, such as an ID number. That column is called the key.',
  code: PD + 'names = pd.DataFrame({\n    "id": [1, 2, 3],\n    "name": ["Ana", "Ben", "Carla"]})\nscores = pd.DataFrame({\n    "id": [1, 3, 4],\n    "score": [90, 80, 70]})\nboth = names.merge(scores, on="id")\nprint(both["name"].tolist())\nfull = names.merge(\n    scores, on="id", how="left")\nprint(len(full))\nprint(full["score"].isna().sum())',
  steps: [
    s([2, 3, 4, 5, 6, 7], 'Two tables. The left one has names, and the right one has scores. Both have an id column.', [...heads, ...left(), ...right()]),
    s(8, 'on="id" tells pandas to match the ids. Id 1 is in both tables, so the two rows become one.', [...heads, ...left({ 0: 'hot' }), ...right({ 0: 'hot' }), ...res([[1, 'Ana', 90]])], '', [link('k0', 0, 0)]),
    s(8, 'Id 3 is in both tables too, even though it is in a different row. pandas looks at the key, not at the position.', [...heads, ...left({ 2: 'hot' }), ...right({ 1: 'hot' }), ...res([[1, 'Ana', 90], [3, 'Carla', 80]])], '', [link('k1', 2, 1)]),
    s([8, 9], 'Ben has no score, and id 4 has no name. A normal merge leaves both of them out. This is called an inner merge.', [...heads, ...left({ 1: 'bad' }), ...right({ 2: 'bad' }), ...res([[1, 'Ana', 90], [3, 'Carla', 80]])], "['Ana', 'Carla']"),
    s([10, 11], 'With how="left", every row of the left table stays. Ben is back, and his missing score is shown as NaN.', [...heads, ...left({ 0: 'hot', 1: 'hot', 2: 'hot' }), ...right(), ...res([[1, 'Ana', '90.0'], [2, 'Ben', 'NaN', 'bad'], [3, 'Carla', '80.0']])], "['Ana', 'Carla']"),
    s([12, 13], 'Now there are 3 rows and 1 gap. The gap tells you who still needs a score.', [...heads, ...left(), ...right(), ...res([[1, 'Ana', '90.0'], [2, 'Ben', 'NaN', 'hot'], [3, 'Carla', '80.0']])], "['Ana', 'Carla']\n3\n1")
  ],
  notes: [
    ['Which rows should stay?', 'inner keeps only the matches. left keeps every row of the first table. outer keeps everything from both. When you are not sure, use left and count the gaps.', PD + 'a = pd.DataFrame({"id": [1, 2]})\nb = pd.DataFrame({"id": [2, 3]})\nfor how in ["inner", "left", "outer"]:\n    print(how, len(a.merge(b, on="id", how=how)))'],
    ['Stack tables with concat', 'Use concat when the tables have the same columns, such as one file for each month. It puts the rows under each other.', PD + 'jan = pd.DataFrame({"sales": [5, 7]})\nfeb = pd.DataFrame({"sales": [6]})\nyear = pd.concat([jan, feb], ignore_index=True)\nprint(year)'],
    ['Repeated keys multiply rows', 'If an id appears twice in both tables, you get four rows for it. validate makes pandas stop when a key is repeated in the wrong table.', PD + 'scores = pd.DataFrame({"id": [1, 1], "score": [90, 85]})\nnames = pd.DataFrame({"id": [1], "name": ["Ana"]})\nprint(scores.merge(names, on="id", validate="many_to_one"))']
  ],
  mistake: ['a = pd.DataFrame({"id": [1, 2]})\nb = pd.DataFrame({"id": ["1", "2"]})\na.merge(b, on="id")', 'The id is a number in one table and text in the other, so pandas stops with a ValueError. Make them the same first, with b["id"] = b["id"].astype(int).'],
  teach: { open: 'Imagine a class list on one sheet of paper, and test scores on another sheet that shows only student numbers. To find the score of Ana, you look up her number on the second sheet. Now imagine doing that for a thousand students. Merge does it in one line.',
    ask: { 2: 'Carla has id 3. In which row of the second table will pandas find her?', 3: 'Look at Ben. His id is 2. What do you think happens to him?', 5: 'How many gaps do you expect in the score column?' },
    close: 'Find the column that both tables share, decide which rows must stay, and always count the rows and the gaps after a merge.' },
  qs: [
    { t: 'mc', q: 'You want a list of all students, also those who have no score yet. The student table is on the left. What do you write?', o: ['students.merge(scores, on="id")', 'students.merge(scores, on="id", how="left")', 'pd.concat([students, scores])', 'students + scores'], a: 1, why: 'how="left" keeps every row of the left table. Missing scores become NaN.' },
    { t: 'out', q: 'What does this print?', code: PD + 'a = pd.DataFrame({"id": [1, 2, 3]})\nb = pd.DataFrame({"id": [2, 3, 4]})\nprint(len(a.merge(b, on="id")))', a: '2', why: 'Only the ids 2 and 3 are in both tables.' },
    { t: 'mc', q: 'You have twelve files with the same columns, one for each month. How do you make one long table?', o: ['Use merge on the month', 'Use concat to stack them', 'Use groupby', 'Use dropna'], a: 1, why: 'The columns are the same, so the rows only need to be placed under each other.' },
    { t: 'fill', q: 'Fill the blank to match the tables by their code column, so this prints 1.', code: PD + 'a = pd.DataFrame({"code": ["x", "y"], "price": [5, 8]})\nb = pd.DataFrame({"code": ["y"], "qty": [3]})\nprint(len(a.merge(b, ___="code")))', a: ['on'], exp: '1', why: 'on names the column that pandas uses to match the rows.' }
  ],
  task: { q: 'One table has products and prices. The other has orders. Merge them into a table named full, so that every order stays. Add a column named total, which is price times qty. Then print the sum of total.', start: PD + '\nproducts = pd.DataFrame({\n    "code": ["P1", "P2", "P3"],\n    "price": [10, 400, 150]})\norders = pd.DataFrame({\n    "code": ["P2", "P1", "P2", "P3"],\n    "qty": [1, 20, 2, 3]})\n\n', hint: 'Start with orders, because every order must stay: full = orders.merge(products, on="code", how="left").',
    sol: PD + '\nproducts = pd.DataFrame({\n    "code": ["P1", "P2", "P3"],\n    "price": [10, 400, 150]})\norders = pd.DataFrame({\n    "code": ["P2", "P1", "P2", "P3"],\n    "qty": [1, 20, 2, 3]})\n\nfull = orders.merge(products, on="code", how="left")\nfull["total"] = full["price"] * full["qty"]\nprint(full["total"].sum())',
    check: 'f=ns.get("full")\nassert f is not None, "Store the merged table in a variable named full."\nassert len(f)==4, "full should have 4 rows, one for each order. It has %d." % len(f)\nassert "price" in f.columns and "qty" in f.columns, "full should have both the price and the qty column."\nassert "total" in f.columns, "Add a column named total to full."\nassert f["total"].sum()==1850, "The totals should add up to 1850, but they add up to %s." % f["total"].sum()\nassert "1850" in out, "Remember to print the sum of total."' }
};

/* ---------- 14 DATES ---------- */
const dX = [24, 52, 80], T = [['2027-01-05', 100], ['2027-01-20', 50], ['2027-02-03', 80]];
const dh = k => ['day', 'sales', 'month'].slice(0, k).map((t, i) => n('h' + i, t, dX[i], 10, 'lab'));
const dr = (cs = [], ms = null, txt = false) => T.flatMap(([d, v], i) => [n('d' + i, txt ? `"${d}"` : d, dX[0], 25 + i * 15, cs[i] || '', 38), n('v' + i, v, dX[1], 25 + i * 15, '', 14), ...(ms ? [n('m' + i, [1, 1, 2][i], dX[2], 25 + i * 15, ms[i] || '', 12)] : [])]);
const dates = {
  name: 'Dates', title: 'Dates can be calculated', stage: 'Data science',
  intro: 'To Python, "2027-01-05" is only text. After you turn it into a real date, pandas can tell you the month or the weekday, sort it correctly, and count the days between two dates.',
  code: PD + 'df = pd.DataFrame({\n    "day": ["2027-01-05", "2027-01-20", "2027-02-03"],\n    "sales": [100, 50, 80]})\ndf["day"] = pd.to_datetime(df["day"])\ndf["month"] = df["day"].dt.month\nprint(df.groupby("month")["sales"].sum().tolist())\ngap = df["day"].iloc[2] - df["day"].iloc[0]\nprint(gap.days)',
  steps: [
    s([2, 3, 4], 'Three days with sales. The quotes show that each day is still plain text.', [...dh(2), ...dr([], null, true)]),
    s(5, 'to_datetime() turns the text into real dates. They look almost the same, but now pandas understands them.', [...dh(2), ...dr(['hot', 'hot', 'hot'])]),
    s(6, 'The short name .dt opens the date tools for a whole column. Here, dt.month takes the month number out of every date.', [...dh(3), ...dr([], ['hot', 'hot', 'hot'])]),
    s(7, 'Now we can group by month. January has 100 plus 50, and February has 80.', [...dh(3), ...dr(['', '', ''], ['good', 'good', 'bad']), n('g1', '150', 38, 80, 'good', 18), n('g2', '80', 66, 80, 'bad', 18)], '[150, 80]'),
    s(8, 'You can also subtract one date from another. We take the last day minus the first day.', [...dh(3), ...dr(['hot', '', 'hot'], [])], '[150, 80]', [['l', 3, 25, 3, 55, 'hotline']]),
    s(9, 'The answer is 29 days. pandas knows how long January is, so you do not have to count.', [...dh(3), ...dr(['good', '', 'good'], []), n('g3', '29 days', 52, 80, 'hot', 28)], '[150, 80]\n29', [['l', 3, 25, 3, 55, 'hotline']])
  ],
  notes: [
    ['More date tools', 'You can also use dt.year, dt.day and dt.day_name(). To make text in the form you want, use dt.strftime. There, %Y is the year, %m the month and %d the day.', PD + 'd = pd.Series(pd.to_datetime(["2027-06-12"]))\nprint(d.dt.day_name()[0])\nprint(d.dt.strftime("%Y-%m")[0])'],
    ['Day first or month first?', '03/04/2027 is 3 April in many countries and March 4 in others. Never let the computer guess. Give the format yourself.', PD + 'print(pd.to_datetime("03/04/2027", format="%d/%m/%Y"))\nprint(pd.to_datetime("03/04/2027", format="%m/%d/%Y"))'],
    ['Dates that make no sense', 'One bad date stops the whole conversion. With errors="coerce", a bad date becomes NaT, which is a gap for dates. Count these gaps afterwards.', PD + 'd = pd.to_datetime(pd.Series(["2027-01-05", "not yet"]), errors="coerce")\nprint(d.isna().sum())']
  ],
  mistake: ['days = ["9/1/2027", "10/2/2027"]\nprint(sorted(days))', 'These are text, so Python compares them letter by letter and puts 10/2/2027 first. Turn them into real dates before you sort or compare.'],
  teach: { open: 'How many days are there between the fifth of January and the third of February? You probably started counting on your fingers. Computers can do this at once, but only if they know that the text is a date.',
    ask: { 3: 'Two of the sales are in January. What will the total for month 1 be?', 5: 'What do you think: how many days are there between the two marked dates?' },
    close: 'Convert first, with to_datetime. Then use dt to take out the month or the weekday, and subtract dates to count days. And always check whether the day or the month comes first.' },
  qs: [
    { t: 'mc', q: 'A column of dates was loaded from a CSV file. Why do you use pd.to_datetime() on it?', o: ['To make the file smaller', 'Because dates in a file are only text at first', 'To delete old dates', 'To show the current time'], a: 1, why: 'A CSV file holds only text. After the conversion, pandas can sort, group and subtract the dates.' },
    { t: 'out', q: 'What does this print?', code: PD + 'a = pd.to_datetime("2027-03-01")\nb = pd.to_datetime("2027-03-15")\nprint((b - a).days)', a: '14', why: 'From day 1 to day 15 of the same month is 14 days.' },
    { t: 'fill', q: 'Fill the blank to take the month from every date, so this prints [4, 12].', code: PD + 'd = pd.Series(pd.to_datetime(["2027-04-09", "2027-12-25"]))\nprint(d.dt.___.tolist())', a: ['month'], exp: '[4, 12]', why: 'dt.month gives the month number of each date.' },
    { t: 'order', q: 'Build a program that prints the weekday of one date.', lines: ['import pandas as pd', 'text = "2027-01-01"', 'day = pd.to_datetime(text)', 'print(day.day_name())'], exp: 'Friday', why: 'Import first, store the text, convert it, and then ask for the weekday.' }
  ],
  task: { q: 'A library wants to know who kept a book for more than 14 days. Turn both date columns into real dates. Add a column named days with the number of days between them. Then put the names of the late readers in a list named late, and print it.', start: PD + '\nloans = pd.DataFrame({\n    "name": ["Ana", "Ben", "Carla", "Dan"],\n    "borrowed": ["2027-01-04", "2027-01-20", "2027-01-25", "2027-02-01"],\n    "returned": ["2027-01-18", "2027-02-10", "2027-02-01", "2027-02-16"]})\n\n', hint: 'After converting both columns, use loans["days"] = (loans["returned"] - loans["borrowed"]).dt.days. Then filter the rows and use ["name"].tolist().',
    sol: PD + '\nloans = pd.DataFrame({\n    "name": ["Ana", "Ben", "Carla", "Dan"],\n    "borrowed": ["2027-01-04", "2027-01-20", "2027-01-25", "2027-02-01"],\n    "returned": ["2027-01-18", "2027-02-10", "2027-02-01", "2027-02-16"]})\n\nloans["borrowed"] = pd.to_datetime(loans["borrowed"])\nloans["returned"] = pd.to_datetime(loans["returned"])\nloans["days"] = (loans["returned"] - loans["borrowed"]).dt.days\nlate = loans[loans["days"] > 14]["name"].tolist()\nprint(late)',
    check: 'f=ns.get("loans")\nassert f is not None and "days" in f.columns, "Add a column named days to loans."\nimport pandas as pd\nassert not pd.api.types.is_timedelta64_dtype(f["days"]), "days should hold plain numbers. Put .dt.days after the subtraction."\nassert [int(x) for x in f["days"]]==[14,21,7,15], "days should be 14, 21, 7 and 15. Yours is %s." % list(f["days"])\nL=ns.get("late")\nassert L is not None, "Store the names in a list named late."\nassert list(L)==["Ben","Dan"], "late should hold Ben and Dan. Exactly 14 days is still on time. Yours is %s." % list(L)\nassert "Ben" in out, "Remember to print late."' }
};

LESSONS.splice(12, 0, combine, dates);
LEARN.splice(12, 0,
  [['pandas: merge, join and concat', 'https://pandas.pydata.org/docs/user_guide/merging.html']],
  [['pandas: working with dates and times', 'https://pandas.pydata.org/docs/user_guide/timeseries.html'], ['pandas: to_datetime', 'https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html']]);
}
