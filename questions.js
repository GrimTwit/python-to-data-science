// Questions that make themselves: every call gives new numbers, words or situations, with the answer worked out to match.
{
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), C = a => a[R(0, a.length - 1)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]] } return a };
const some = (n, a, b) => { const s = new Set; while (s.size < n) s.add(R(a, b)); return shuffle([...s]) }; // n different numbers
const sum = a => a.reduce((x, y) => x + y, 0), list = a => '[' + a.join(', ') + ']';
const out = (code, a, why, q = 'What does this print?', alt) => ({ t: 'out', q, code, a: String(a), why, alt });
const mc = (q, code, a, wrong, why) => ({ t: 'mc', q, code, o: [String(a), ...new Set(wrong.map(String))].filter((x, i) => !i || x !== String(a)).slice(0, 4), a: 0, why });
const WORDS = ['planet', 'school', 'garden', 'monkey', 'window', 'bridge', 'rocket', 'island'], NAMES = ['Ana', 'Ben', 'Carla', 'Dan', 'Ella', 'Finn'];
const NP = 'import numpy as np\n', PD = 'import pandas as pd\n';

const GEN = [
/* Print */ [
  () => { const a = R(2, 9), b = R(3, 9), w = C(['Total:', 'Answer:', 'Points:']); return out(`print("${w}", ${a} * ${b})`, `${w} ${a * b}`, `Python prints the text, a space, and then the result of ${a} * ${b}.`, 'Type exactly what appears on the screen.') },
  () => { const a = R(2, 9), b = R(2, 9), o = C(['+', '*']), v = o === '+' ? a + b : a * b; return mc('What does this print?', `print("${a} ${o} ${b}")`, `${a} ${o} ${b}`, [v, `"${a} ${o} ${b}"`, 'An error'], 'The quotes make it text, so Python shows it as written and does not calculate.') },
  () => { const a = R(5, 20), b = R(1, 4), w = C(['Hi', 'Bye', 'Ready']); return out(`print(${a} - ${b})\n# print(${a} + ${b})\nprint("${w}")`, `${a - b}\n${w}`, 'The line that starts with # is a comment, so Python skips it.', 'Type every line this prints.') }],
/* Variables */ [
  () => { const a = R(2, 20), b = R(2, 9); return out(`x = ${a}\ny = ${b}\nx = x + y\nprint(x, y)`, `${a + b} ${b}`, `x becomes ${a} + ${b}. y was never changed.`) },
  () => { const a = R(2, 9), b = R(2, 9); return mc('What does this print?', `a = "${a}"\nb = "${b}"\nprint(a + b)`, `${a}${b}`, [a + b, `${a} ${b}`, 'An error'], 'Both values are text, so + joins them.') },
  () => { const a = R(10, 50), b = R(2, 9); return out(`text = "${a}"\nprint(int(text) + ${b})`, a + b, `int() turns the text into the number ${a}, and then ${b} is added.`) }],
/* Strings */ [
  () => { const w = C(WORDS), i = R(1, 4); return out(`word = "${w}"\nprint(word[${i}])`, w[i], `Counting starts at 0, so index ${i} is character number ${i + 1}.`) },
  () => { const w = C(WORDS), a = R(0, 2), b = a + R(2, 3); return mc('What does this print?', `word = "${w}"\nprint(word[${a}:${b}])`, w.slice(a, b), [w.slice(a, b + 1), w.slice(a + 1, b + 1), w.slice(a + 1, b), 'An error'], `The slice starts at index ${a} and stops before index ${b}.`) },
  () => { const w = C(WORDS), n = C(NAMES); return out(`a = "${n}"\nb = "${w}"\nprint(len(a + b))`, n.length + w.length, `The joined text is ${n}${w}. len() counts its characters.`) }],
/* Decisions */ [
  () => { const s = C([R(90, 100), R(75, 89), R(40, 74), 90, 75]), g = s >= 90 ? 'Excellent' : s >= 75 ? 'Pass' : 'Retake'; return out(`score = ${s}\nif score >= 90:\n    print("Excellent")\nelif score >= 75:\n    print("Pass")\nelse:\n    print("Retake")`, g, `Python checks from the top and runs the first block that fits ${s}.`) },
  () => { const a = R(14, 24), t = C(['True', 'False']), o = C(['and', 'or']), x = a >= 18, y = t === 'True', v = o === 'and' ? x && y : x || y; return out(`age = ${a}\nmember = ${t}\nprint(age >= 18 ${o} member)`, v ? 'True' : 'False', `age >= 18 is ${x ? 'True' : 'False'} and member is ${t}. ${o === 'and' ? 'and needs both to be True.' : 'or needs at least one to be True.'}`) },
  () => { const n = R(10, 40), k = R(3, 6), z = n % k === 0; return out(`n = ${n}\nif n % ${k} == 0:\n    print("Yes")\nelse:\n    print("No")\nprint("End")`, `${z ? 'Yes' : 'No'}\nEnd`, `The remainder of ${n} divided by ${k} is ${n % k}. The last line is outside the if, so it always runs.`, 'Type every line this prints.') }],
/* Loops */ [
  () => { const a = R(1, 3), b = a + R(3, 4), v = []; for (let i = a; i < b; i++) v.push(i); return out(`total = 0\nfor i in range(${a}, ${b}):\n    total += i\nprint(total)`, sum(v), `The numbers are ${v.join(', ')}. range stops before ${b}.`) },
  () => { const v = some(5, 1, 30), t = R(8, 20), c = v.filter(x => x > t).length; return out(`count = 0\nfor x in ${list(v)}:\n    if x > ${t}:\n        count += 1\nprint(count)`, c, `${c === 1 ? 'One number is' : c + ' numbers are'} greater than ${t}.`) },
  () => { const m = R(5, 12) * 10, d = R(2, 4) * 10, r = Math.ceil(m / d); return out(`money = ${m}\ndays = 0\nwhile money > 0:\n    money -= ${d}\n    days += 1\nprint(days)`, r, `Each round takes away ${d}. After ${r} rounds money is no longer greater than 0.`) }],
/* Lists */ [
  () => { const v = some(3, 1, 9), n = R(10, 20), i = C([0, 1, -1]), w = [...v, n]; return out(`nums = ${list(v)}\nnums.append(${n})\nprint(nums[${i}])`, w.at(i), `The list is now ${list(w)}. ${i < 0 ? 'Index -1 is the last item.' : 'Indexes start at 0.'}`) },
  () => { const v = some(4, 1, 20), t = R(5, 14), k = v.filter(x => x > t); return out(`nums = ${list(v)}\nprint([n for n in nums if n > ${t}])`, list(k), `Only items greater than ${t} are kept, in their original order.`) },
  () => { const v = some(4, 1, 20), x = C(v), l = v.filter(y => y !== x).sort((a, b) => a - b); return out(`nums = ${list(v)}\nnums.remove(${x})\nnums.sort()\nprint(nums)`, list(l), `${x} is taken out, and the rest are sorted from smallest to largest.`) }],
/* Dictionaries */ [
  () => { const [a, b, d] = some(3, 1, 30), k = C(['pen', 'book']); return out(`stock = {"pen": ${a}, "book": ${b}}\nstock["${k}"] = ${d}\nprint(stock["pen"], stock["book"])`, k === 'pen' ? `${d} ${b}` : `${a} ${d}`, `The key "${k}" already exists, so its value is replaced.`) },
  () => { const a = R(1, 9), k = C(['pen', 'ruler', 'bag']); return out(`stock = {"pen": ${a}}\nprint(stock.get("${k}", 0))`, k === 'pen' ? a : 0, k === 'pen' ? 'The key exists, so get() returns its value.' : `"${k}" is not a key, so get() returns the fallback value 0.`) },
  () => { const v = Array.from({ length: 5 }, () => C(['red', 'blue'])), k = C(['red', 'blue']); if (!v.includes(k)) v[2] = k; return out(`count = {}\nfor c in ${list(v.map(x => `"${x}"`))}:\n    count[c] = count.get(c, 0) + 1\nprint(count["${k}"])`, v.filter(x => x === k).length, `The loop adds 1 each time it meets "${k}".`) }],
/* Functions */ [
  () => { const a = R(2, 5), b = R(1, 9), x = R(2, 9); return out(`def f(x):\n    return x * ${a} + ${b}\n\nprint(f(${x}))`, x * a + b, `${x} * ${a} is ${x * a}, and adding ${b} gives ${x * a + b}.`) },
  () => { const a = R(2, 6), x = R(2, 9); return mc('What does this print?', `def f(x):\n    x * ${a}\n\nprint(f(${x}))`, 'None', [x * a, x, 'An error'], 'There is no return, so the result is lost and the function gives back None.') },
  () => { const p = R(2, 9) * 10, t = R(1, 9), g = C([0, R(10, 20)]); return out(`def cost(price, fee=${t}):\n    return price + fee\n\nprint(cost(${p}${g ? ', ' + g : ''}))`, p + (g || t), g ? `The call gives fee the value ${g}, which replaces the default.` : `No fee is given, so the default ${t} is used.`) }],
/* Errors */ [
  () => { const n = R(4, 9), e = C([['IndexError', `nums = [1, 2, 3]\nprint(nums[${n}])`, 'That position does not exist in the list.'], ['KeyError', `ages = {"Ana": ${n}}\nprint(ages["Ben"])`, 'The key "Ben" is not in the dictionary.'], ['ValueError', 'print(int("hello"))', 'The text cannot be turned into a number.'], ['TypeError', `print("Total: " + ${n})`, 'Text and a number cannot be joined with +.'], ['ZeroDivisionError', `print(${n} / 0)`, 'A number cannot be divided by zero.'], ['NameError', `total = ${n}\nprint(totl)`, 'totl is a spelling mistake. That name was never created.']]); return { ...mc('Which error does this cause?', e[1], e[0], shuffle(['IndexError', 'KeyError', 'ValueError', 'TypeError', 'ZeroDivisionError', 'NameError'].filter(x => x !== e[0])), e[2]), err: 1 } },
  () => { const [a, b] = some(2, 1, 20), v = shuffle([`"${a}"`, `"${b}"`, '"n/a"']); return out(`total = 0\nfor v in ${list(v)}:\n    try:\n        total += int(v)\n    except ValueError:\n        total += 0\nprint(total)`, a + b, `"n/a" causes a ValueError, so it adds 0. The other two add up to ${a + b}.`) },
  () => { const a = R(2, 9) * 2, b = C([0, 2]); return out(`try:\n    print(${a} / ${b})\n    print("Done")\nexcept ZeroDivisionError:\n    print("Problem")`, b ? `${a / 2}.0\nDone` : 'Problem', b ? 'No error happens, so except is skipped. Division with / always gives a decimal number.' : 'The division fails at once, so Python jumps to except and "Done" never prints.', 'Type every line this prints.') }],
/* NumPy */ [
  () => { const v = some(3, 10, 30), k = R(2, 3); return mc('What does this print?', `${NP}a = np.array(${list(v)})\nprint(a * ${k})`, `[${v.map(x => x * k).join(' ')}]`, [`[${Array(k).fill(v.join(' ')).join(' ')}]`, sum(v) * k, 'An error'], `The multiplication applies to every item. Repeating is what a plain list would do.`) },
  () => { const v = some(5, 1, 40), t = R(12, 28); return out(`${NP}a = np.array(${list(v)})\nprint((a > ${t}).sum())`, v.filter(x => x > t).length, `Each True counts as 1, so the sum tells you how many items are greater than ${t}.`) },
  () => { const v = some(4, 1, 30), t = Math.max(...v) - 1 - R(0, 6), k = v.filter(x => x > t); return out(`${NP}a = np.array(${list(v)})\nprint(a[a > ${t}].sum())`, sum(k), `The mask keeps ${k.join(' and ')}. Their sum is ${sum(k)}.`) }],
/* pandas */ [
  () => { const v = some(4, 50, 100), t = R(60, 85); return out(`${PD}df = pd.DataFrame({"score": ${list(v)}})\nprint(len(df[df["score"] >= ${t}]))`, v.filter(x => x >= t).length, `Count the rows with a score of at least ${t}.`) },
  () => { const v = some(3, 50, 100), n = shuffle(NAMES).slice(0, 3), up = C([true, false]), i = v.indexOf(up ? Math.min(...v) : Math.max(...v)); return out(`${PD}df = pd.DataFrame({\n    "name": ${list(n.map(x => `"${x}"`))},\n    "score": ${list(v)}})\ntop = df.sort_values("score", ascending=${up ? 'True' : 'False'})\nprint(top["name"].iloc[0])`, n[i], `ascending=${up ? 'True puts the lowest' : 'False puts the highest'} score first, and iloc[0] is the first row.`) },
  () => { const p = some(3, 2, 9), q = some(3, 1, 6), t = p.map((x, i) => x * q[i]); return out(`${PD}df = pd.DataFrame({"price": ${list(p)}, "qty": ${list(q)}})\ndf["total"] = df["price"] * df["qty"]\nprint(df["total"].sum())`, sum(t), `The totals are ${t.join(', ')}. Added together they make ${sum(t)}.`) }],
/* Data cleaning */ [
  () => { const v = some(4, 1, 20), g = shuffle(['Red', 'Red', 'Blue', 'Blue']), k = C(['Red', 'Blue']); return out(`${PD}df = pd.DataFrame({\n    "team": ${list(g.map(x => `"${x}"`))},\n    "points": ${list(v)}})\nprint(df.groupby("team")["points"].sum()["${k}"])`, sum(v.filter((_, i) => g[i] === k)), `Add only the points that belong to ${k}.`) },
  () => { const n = R(1, 3), v = shuffle([...some(5 - n, 1, 20), ...Array(n).fill('None')]), m = C(['gap', 'len']); return out(`${PD}s = pd.Series(${list(v)})\nprint(${m === 'gap' ? 's.isna().sum()' : 'len(s.dropna())'})`, m === 'gap' ? n : 5 - n, m === 'gap' ? 'isna() marks each gap as True, and sum() counts them.' : 'dropna() removes the gaps, and len() counts what is left.') },
  () => { const [a, b, c] = some(3, 1, 9), v = shuffle([a, a, b, c, c]); return out(`${PD}df = pd.DataFrame({"x": ${list(v)}})\ndf = df.drop_duplicates()\nprint(len(df), df["x"].sum())`, `3 ${a + b + c}`, `Three different values remain: ${[...new Set(v)].join(', ')}.`) }],
/* Charts and stats */ [
  () => { const v = some(5, 1, 60), m = [...v].sort((a, b) => a - b)[2]; return out(`${NP}print(np.median(${list(v)}))`, `${m}.0`, `Sort the numbers first: ${[...v].sort((a, b) => a - b).join(', ')}. The middle one is ${m}.`, 'What does this print?', [String(m)]) },
  () => { const m = R(20, 60), [a, b] = some(2, 1, 9), v = shuffle([m - a, m + a, m - b, m + b]); return out(`${NP}print(np.mean(${list(v)}))`, `${m}.0`, `The total is ${4 * m}. Divided by 4, that is ${m}.`, 'What does this print?', [String(m)]) },
  () => { const c = C([['how the temperature changed during one week', 'Line chart', 'A line shows change over time.'], ['how the number of students differs between five schools', 'Bar chart', 'Bars make it easy to compare separate groups.'], ['whether taller people also weigh more', 'Scatter plot', 'A scatter plot shows the relationship between two numbers.'], ['how the ages of 500 customers are spread out', 'Histogram', 'A histogram shows the shape of one column of numbers.'], ['how website visits grew each month', 'Line chart', 'A line shows change over time.'], ['whether hours of practice go together with game scores', 'Scatter plot', 'A scatter plot shows the relationship between two numbers.']]); return mc(`You want to show ${c[0]}. Which chart fits best?`, undefined, c[1], ['Line chart', 'Bar chart', 'Scatter plot', 'Histogram'], c[2]) }],
/* Machine learning */ [
  () => { const b = R(20, 50), m = R(3, 9), h = R(2, 7); return out(`# a line found by a model\nbase = ${b}\nslope = ${m}\nhours = ${h}\nprint(base + slope * hours)`, b + m * h, `${m} * ${h} is ${m * h}. Adding the base ${b} gives the prediction ${b + m * h}.`, 'What does this model predict?') },
  () => { const c = C([['the price of a house', 0], ['whether a photo shows a cat or a dog', 1], ['how many customers will come tomorrow', 0], ['whether a student will pass or fail', 1], ['the temperature at noon', 0], ['which of three plant types a leaf comes from', 1]]); return mc(`A model predicts ${c[0]}. What kind of problem is it?`, undefined, c[1] ? 'Classification' : 'Regression', ['Classification', 'Regression', 'Cleaning', 'Sorting'], c[1] ? 'The answer is a category.' : 'The answer is a number.') },
  () => { const k = R(0, 2), a = [R(95, 99), R(85, 90), R(50, 56)][k], b = [R(52, 64), a - R(1, 2), a - R(1, 2)][k], o = ['It is overfitting', 'It works well on new data', 'It is too simple to find the pattern']; return mc(`A model scores ${a}% on training data and ${b}% on test data. What is the best description?`, undefined, o[k], [...o, 'It has never been trained'], ['The large gap shows that it memorised the training data.', 'Both scores are high and close together.', 'Both scores are low, so it did not even learn the training data well.'][k]) }]
];

const fresh = make => { const q = make(); q.make = make; return q }, last = {};
// A new quiz: written questions mixed with self-made ones, avoiding the written questions used last time where possible.
var course_quiz = i => {
  const old = last[i] || [], fixed = [...shuffle(ALLQ(i).filter(q => !old.includes(q))), ...shuffle(old)];
  let quiz;
  if (i < LESSONS.length) { const f = R(2, 3), pick = fixed.slice(0, f); last[i] = pick; quiz = [...pick, ...shuffle(GEN[i]).slice(0, 5 - f).map(fresh)] }
  else { const pick = fixed.slice(0, 4); last[i] = pick; quiz = [...pick, ...shuffle(GEN.map((_, k) => k)).slice(0, 6).map(k => { const m = C(GEN[k]); return fresh(() => { const q = m(); return { ...q, q: LESSONS[k].name + '. ' + q.q } }) })] }
  return shuffle(quiz);
};
const ALLQ = i => (LESSONS[i] || FINAL).qs;
course_quiz.GEN = GEN;
}
