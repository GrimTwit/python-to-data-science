// More extra lessons: data structures, algorithms, charts and machine learning. Same format as extras.js.
{
const R = String.raw, W3 = 'https://www.w3schools.com/python/', add = l => EXTRAS.push({ stage: 'Extra lesson', ...l });
const PLT = 'import matplotlib.pyplot as plt\n';

/* ---------- STACKS AND QUEUES ---------- */
{
  const st = (L, c = {}) => [n('zs', 'stack', 24, 50, 'zone', 40, 90), ...L.map((t, i) => n('s' + i, t, 24, 78 - i * 20, c[i] || '', 28))], qu = (L, c = {}) => [n('zq', 'queue', 73, 50, 'zone', 50, 90), n('fr', 'front', 60, 26, 'lab'), ...L.map(([id, t], i) => n(id, t, 60 + i * 24, 44, c[id] || '', 18))];
  add({
    name: 'Stacks and queues', title: 'Last in first out, or first in first out', need: 13,
    intro: 'How you store data decides how fast and how easily you can use it. A stack is like a pile of plates: you take the newest one from the top. A queue is like a line at a shop: the first one in is the first one out.',
    code: 'from collections import deque\n\nstack = []\nstack.append("plate 1")\nstack.append("plate 2")\nprint(stack.pop())\n\nqueue = deque()\nqueue.append("Ana")\nqueue.append("Ben")\nprint(queue.popleft())',
    steps: [
      s([3, 4], 'A normal list makes a good stack. The first plate goes on the table.', st(['plate 1'], { 0: 'hot' })),
      s(5, 'The second plate goes on top of the first one.', st(['plate 1', 'plate 2'], { 1: 'hot' })),
      s(6, 'pop() takes the plate from the top. So the last one in is the first one out.', [...st(['plate 1']), n('s1', 'plate 2', 60, 20, 'good', 28)], 'plate 2', [['l', 36, 52, 47, 27, 'hotline']]),
      s([8, 9], 'For a queue we use a deque, which is a list that is fast at both ends. Ana comes first.', [...st(['plate 1']), ...qu([['qa', 'Ana']], { qa: 'hot' })], 'plate 2'),
      s(10, 'Ben comes next, and he stands behind her.', [...st(['plate 1']), ...qu([['qa', 'Ana'], ['qb', 'Ben']], { qb: 'hot' })], 'plate 2'),
      s(11, 'popleft() takes the one at the front. Ana was first in, so she is first out, and Ben moves up.', [...st(['plate 1']), ...qu([['qb', 'Ben']]), n('qa', 'Ana', 73, 76, 'good', 18)], 'plate 2\nAna')
    ],
    notes: [
      ['Where you meet them', 'Undo in a text editor is a stack: the last change is undone first. Print jobs are a queue.', 'done = []\nfor action in ["type", "delete", "paste"]:\n    done.append(action)\nprint("Undo", done.pop())\nprint("Undo", done.pop())'],
      ['Linked lists', 'Here every item knows only the next one, like a treasure hunt where each note tells you where to go next. Adding at the start is fast, but to find something you must follow the chain.', 'class Node:\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\nstart = Node("a", Node("b", Node("c")))\nnode = start\nwhile node is not None:\n    print(node.value)\n    node = node.next'],
      ['Hash tables', 'How does a dictionary find a key so fast? It calculates a box number from the key and looks only in that box. This is a tiny version of the idea.', 'boxes = [[] for i in range(5)]\n\ndef box_number(key):\n    return sum(ord(letter) for letter in key) % 5\n\nfor key, value in [("pen", 12), ("bag", 3)]:\n    boxes[box_number(key)].append((key, value))\nprint(box_number("pen"))\nprint(boxes[box_number("pen")])'],
      ['Lists and arrays', 'A list can hold anything. An array from the array module holds only one type of number, so it needs less memory. For real calculations, NumPy arrays are better.', 'from array import array\n\nnumbers = array("i", [4, 7, 2])  # i means whole numbers\nnumbers.append(9)\nprint(numbers[1], len(numbers))']
    ],
    mistake: ['stack = []\nprint(stack.pop())', 'You cannot take a plate from an empty table. Python stops with an IndexError. First ask: if stack: because an empty list counts as False.'],
    teach: { open: 'Think of a pile of plates in the kitchen. You never pull out the plate at the bottom. You take the one on top. But at the shop, the person who came last does not get served first. People would be angry! So there are two ways to wait, and programs use both.',
      ask: { 2: 'We call pop. Which plate comes off, number 1 or number 2?', 5: 'Ana and Ben are waiting. Who will be served first?' },
      close: 'A stack gives back the newest item, and a queue gives back the oldest one. In Python, use a list for a stack and a deque for a queue.' },
    learn: [['Python tutorial: lists as stacks and queues', PYDOC + 'tutorial/datastructures.html#using-lists-as-stacks'], ['W3Schools: stacks', W3 + 'python_dsa_stacks.asp'], ['W3Schools: queues', W3 + 'python_dsa_queues.asp']],
    qs: [
      { t: 'out', q: 'What does this print?', code: 's = []\ns.append(1)\ns.append(2)\ns.append(3)\ns.pop()\nprint(s.pop())', a: '2', why: 'The first pop takes 3, and the second one takes 2.' },
      { t: 'mc', q: 'A browser has a Back button that shows the last page you visited. What fits best?', o: ['A stack', 'A queue', 'A set', 'A tuple'], a: 0, why: 'The newest page must come back first, and that is a stack.' },
      { t: 'fill', q: 'Fill the blank to serve the first customer, so this prints Ana.', code: 'from collections import deque\nq = deque(["Ana", "Ben", "Carla"])\nprint(q.___())', a: ['popleft'], exp: 'Ana', why: 'popleft() takes the item at the front. pop() would take Carla.' },
      { t: 'mc', q: 'Why is finding a key in a dictionary so fast?', o: ['The keys are in alphabetical order', 'Python calculates from the key where to look', 'Python looks at all keys at the same time', 'Dictionaries are always small'], a: 1, why: 'This is how a hash table works. It does not have to search through all the keys.' }
    ],
    task: { q: 'Write a function balanced(text) that checks the brackets ( ) and [ ]. It returns True when every bracket is closed in the right order, and False otherwise. So "(a[b])" is fine, but "(a[b)]" and "((" are not.', start: 'def balanced(text):\n    stack = []\n    # your code here\n    return False\n\nprint(balanced("(a[b])"))\nprint(balanced("(a[b)]"))', hint: 'Put every opening bracket on the stack. For a closing bracket, the stack must not be empty, and pop() must give the opening one that belongs to it. At the end, the stack must be empty.',
      sol: 'def balanced(text):\n    stack = []\n    opening = {")": "(", "]": "["}\n    for letter in text:\n        if letter in "([":\n            stack.append(letter)\n        elif letter in opening:\n            if not stack or stack.pop() != opening[letter]:\n                return False\n    return len(stack) == 0\n\nprint(balanced("(a[b])"))\nprint(balanced("(a[b)]"))',
      check: R`f=ns.get("balanced")
assert callable(f), "Define a function named balanced."
for t,w in [("(a[b])",True),("(a[b)]",False),("((",False),("",True),("no brackets",True),("]",False),("()[]",True),("(()",False),("[()()]",True),(")(",False)]:
    try: r=f(t)
    except IndexError: raise AssertionError("balanced(%r) took something from an empty stack. Check first whether the stack is empty." % t)
    assert r is w, "balanced(%r) should be %s, but it is %r." % (t,w,r)` }
  });
}

/* ---------- SEARCHING AND SORTING ---------- */
{
  const V = [3, 8, 12, 20, 31, 45, 60], X = i => 11 + i * 13, row = (lo, hi, c = {}) => [...V.map((v, i) => n('v' + i, v, X(i), 40, c[i] || (i < lo || i > hi ? 'dim' : ''), 11)), ...V.map((_, i) => n('i' + i, i, X(i), 58, 'lab'))], tag = (lo, mid, hi) => [n('lo', 'low', X(lo), lo === hi ? 92 : 76, 'lab'), ...(mid === undefined ? [] : [n('mi', 'mid', X(mid), 20, 'lab')]), n('hi', 'high', X(hi), 76, 'lab')];
  const t = n('tg', 'target = 31', 20, 8, 'lab');
  add({
    name: 'Search and sort', title: 'Find and sort like a computer', need: 10,
    intro: 'in, index() and sorted() do this work for you. But how do they find and sort things? When you know a few methods, called algorithms, you understand why some programs are fast and others are slow.',
    code: 'numbers = [3, 8, 12, 20, 31, 45, 60]\ntarget = 31\nlow, high = 0, len(numbers) - 1\nwhile low <= high:\n    mid = (low + high) // 2\n    if numbers[mid] == target:\n        print("Found at", mid)\n        break\n    if numbers[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1',
    steps: [
      s([1, 2], 'We look for 31 in a list that is already in order. This method is called binary search.', [t, ...row(0, 6)]),
      s(3, 'low and high mark the part where 31 can still be. At first that is the whole list.', [t, ...row(0, 6), ...tag(0, undefined, 6)]),
      s([5, 6], 'Two slashes divide and drop the part after the point, so 6 // 2 is 3. We look there, at index 3, and we find 20, and that is not 31.', [t, ...row(0, 6, { 3: 'hot' }), ...tag(0, 3, 6)]),
      s([9, 10], '20 is less than 31, so 31 must be to the right. We can forget the whole left half at once.', [t, ...row(4, 6), ...tag(4, undefined, 6)]),
      s([5, 6], 'The new middle is index 5, with 45.', [t, ...row(4, 6, { 5: 'hot' }), ...tag(4, 5, 6)]),
      s([11, 12], '45 is too large, so now we forget the right side. Only one number is left.', [t, ...row(4, 4), ...tag(4, undefined, 4)]),
      s([6, 7, 8], 'It is 31, at index 4, and break ends the loop. We needed 3 looks. In a list of a million numbers, 20 looks are enough.', [t, ...row(4, 4, { 4: 'good' }), ...tag(4, 4, 4)], 'Found at 4')
    ],
    notes: [
      ['Linear search', 'Look at every item from the start. It is slow for long lists, but it works in any order.', 'def find(items, target):\n    for i, item in enumerate(items):\n        if item == target:\n            return i\n    return -1\n\nprint(find([8, 3, 20, 5], 20))'],
      ['Bubble sort', 'Compare two neighbors, and swap them when they are in the wrong order. The largest number moves to the end like a bubble in water. Repeat until everything is in order.', 'a = [5, 2, 9, 1]\nfor end in range(len(a) - 1, 0, -1):\n    for i in range(end):\n        if a[i] > a[i + 1]:\n            a[i], a[i + 1] = a[i + 1], a[i]\n    print(a)'],
      ['Selection sort', 'Find the smallest item, move it to a new list, and repeat with the rest.', 'rest = [5, 2, 9, 1]\nresult = []\nwhile rest:\n    smallest = min(rest)\n    rest.remove(smallest)\n    result.append(smallest)\nprint(result)'],
      ['Insertion sort', 'This is how many people sort playing cards. Take the next card, and push it into the right place among the cards you already hold.', 'hand = []\nfor card in [5, 2, 9, 1]:\n    i = 0\n    while i < len(hand) and hand[i] < card:\n        i += 1\n    hand.insert(i, card)\nprint(hand)'],
      ['Quick sort', 'Choose one item. Put the smaller ones to its left and the others to its right. Then the function calls itself for both sides, as in the extra lesson Recursion. This is much faster for long lists.', 'def quick(a):\n    if len(a) < 2:\n        return a\n    first, rest = a[0], a[1:]\n    small = [x for x in rest if x < first]\n    large = [x for x in rest if x >= first]\n    return quick(small) + [first] + quick(large)\n\nprint(quick([5, 2, 9, 1]))'],
      ['Merge sort', 'Cut the list in two, sort both halves with recursion, and put them together again, always taking the smaller front item. Python uses a method that is related to this one.', 'def merge_sort(a):\n    if len(a) < 2:\n        return a\n    half = len(a) // 2\n    left, right = merge_sort(a[:half]), merge_sort(a[half:])\n    result = []\n    while left and right:\n        side = left if left[0] <= right[0] else right\n        result.append(side.pop(0))\n    return result + left + right\n\nprint(merge_sort([5, 2, 9, 1]))']
    ],
    mistake: ['numbers = [31, 3, 60, 12, 8]\n# binary search for 12: the middle is 60,\n# so it goes left, but 12 is on the right', 'Binary search works only when the list is in order. In a mixed list it can walk away from the answer without any error. Sort first, or use a linear search.'],
    teach: { open: 'I am thinking of a number between 1 and 100. You guess 50, and I say: higher. Now you will not guess 51. You will guess 75, because that removes half of the numbers again. You already know binary search!',
      ask: { 3: 'We found 20, but we want 31. On which side must we continue, left or right?', 5: 'The middle is 45 now. That is too large. Which numbers are left?' },
      close: 'Binary search halves the list in every step, but the list must be in order. In real programs, use sorted and in. They are fast and well tested.' },
    learn: [['Python: sorting how to', PYDOC + 'howto/sorting.html'], ['Python: bisect', PYDOC + 'library/bisect.html'], ['W3Schools: binary search', W3 + 'python_dsa_binarysearch.asp'], ['W3Schools: bubble sort', W3 + 'python_dsa_bubblesort.asp']],
    qs: [
      { t: 'mc', q: 'What must be true before you can use binary search?', o: ['The list has no double values', 'The list is in order', 'The list has an even length', 'The list holds only numbers'], a: 1, why: 'Only in an ordered list do you know on which side the target must be.' },
      { t: 'out', q: 'One round of bubble sort. What does this print?', code: 'a = [4, 1, 3]\nfor i in range(2):\n    if a[i] > a[i + 1]:\n        a[i], a[i + 1] = a[i + 1], a[i]\nprint(a)', a: '[1, 3, 4]', why: '4 swaps with 1, and then with 3, so it ends at the back.' },
      { t: 'mc', q: 'A list with 1000 ordered numbers. About how many looks does binary search need at most?', o: ['10', '100', '500', '1000'], a: 0, why: 'You halve the list each time: 1000, 500, 250 and so on. After about 10 steps, one number is left.' },
      { t: 'mc', q: 'You have a short list without any order, and you look for one name once. What is the simplest good choice?', o: ['Linear search', 'Binary search', 'Quick sort and then binary search', 'Merge sort'], a: 0, why: 'Going through a short list once takes almost no time, and it needs no sorting.' }
    ],
    task: { q: 'Write your own sort. The function my_sort(numbers) returns a new list with the numbers from small to large. Do not use sorted() or sort(), and do not change the list you were given.', start: 'def my_sort(numbers):\n    # your code here\n    pass\n\nscores = [70, 95, 60, 95, 82]\nprint(my_sort(scores))\nprint(scores)', hint: 'Selection sort is the easiest. First make a copy with rest = numbers.copy(). Then move min(rest) to a result list until rest is empty.',
      sol: 'def my_sort(numbers):\n    rest = numbers.copy()\n    result = []\n    while rest:\n        smallest = min(rest)\n        rest.remove(smallest)\n        result.append(smallest)\n    return result\n\nscores = [70, 95, 60, 95, 82]\nprint(my_sort(scores))\nprint(scores)',
      check: R`import re
f=ns.get("my_sort")
assert callable(f), "Define a function named my_sort."
for a in ([70,95,60,95,82],[3,2,1],[1],[],[5,5,2],[-3,4,0]):
    b=list(a); r=f(b)
    assert r is not None, "my_sort should give back a list. Did you forget return?"
    assert list(r)==sorted(a), "my_sort(%s) should be %s, but it is %s." % (a,sorted(a),r)
    assert b==a, "my_sort changed the list it was given. Work with a copy."
code="\n".join(x.split("#")[0] for x in src.splitlines())
assert not re.search(r"(?<![\w.])sorted\s*\(|\.sort\s*\(",code), "It works, but sorted() or sort() did the job. Try to write the sorting yourself."` }
  });
}

/* ---------- TREES AND GRAPHS ---------- */
{
  const P = { r: ['50', 50, 16], a: ['30', 26, 46], b: ['70', 74, 46], c: ['40', 40, 78] }, tree = (k, c = {}) => Object.entries(P).slice(0, k).map(([id, [t, x, y]]) => n(id, t, x, y, c[id] || '', 14)), E = [['e1', 45, 23, 31, 39], ['e2', 55, 23, 69, 39], ['e3', 30, 53, 37, 71]], ed = (k, h) => E.slice(0, k).map((e, i) => [...e, i === h ? 'hotline' : '']);
  add({
    name: 'Trees and graphs', title: 'Data with branches and roads', need: 13,
    intro: 'Not everything fits in a row. Folders, families and menus have branches, and that is a tree. Cities with roads between them, or friends who know each other, form a graph.',
    code: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\n\nroot = Node(50)\nroot.left = Node(30)\nroot.right = Node(70)\nroot.left.right = Node(40)\n\nnode = root\nwhile node.value != 40:\n    if 40 < node.value:\n        node = node.left\n    else:\n        node = node.right\n    print(node.value)',
    steps: [
      s([1, 2, 3, 4, 5], 'A node holds one value, and it can have a left and a right branch. At first, both are None.', [n('pl', 'Node', 50, 16, 'hot', 20), n('p1', 'left', 30, 46, 'lab'), n('p2', 'right', 70, 46, 'lab')], '', [['e1', 45, 23, 34, 39], ['e2', 55, 23, 66, 39]]),
      s(7, 'The first node is called the root. Trees in programs grow downwards.', tree(1, { r: 'hot' })),
      s([8, 9], 'The rule of this tree: smaller values go to the left, and larger ones to the right. It is called a binary search tree.', tree(3, { a: 'hot', b: 'hot' }), '', ed(2)),
      s(10, '40 is less than 50, so it goes left. But it is greater than 30, so there it goes right.', tree(4, { c: 'hot' }), '', ed(3, 2)),
      s([12, 13], 'Now we search for 40, and we start at the root.', tree(4, { r: 'hot' }), '', ed(3)),
      s([14, 15, 18], '40 is less than 50, so we go left and come to 30. The whole right side is skipped.', tree(4, { a: 'hot', b: 'dim' }), '30', ed(3, 0)),
      s([16, 17, 18], '40 is greater than 30, so we go right. And there it is, after only two steps.', tree(4, { c: 'good', b: 'dim' }), '30\n40', ed(3, 2))
    ],
    notes: [
      ['Visit the whole tree', 'The function calls itself for the left branch and for the right one. This is explained in the extra lesson Recursion. In a binary search tree, this gives the values in order.', 'class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\ndef show(node):\n    if node is not None:\n        show(node.left)\n        print(node.value)\n        show(node.right)\n\nshow(Node(50, Node(30), Node(70)))'],
      ['A graph is a dictionary', 'Each place has a list of its neighbors. That is all you need to store a map.', 'roads = {\n    "Manila": ["Batangas", "Baguio"],\n    "Batangas": ["Manila"],\n    "Baguio": ["Manila"]}\nfor city in roads["Manila"]:\n    print("Manila to", city)'],
      ['The shortest way', 'Use a queue, as in the extra lesson Stacks and queues: first visit all neighbors, then their neighbors, and so on. The first time you reach the goal, you have the way with the fewest steps.', 'from collections import deque\n\nroads = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": ["E"], "E": []}\nways = deque([["A"]])\nseen = {"A"}\nwhile ways:\n    way = ways.popleft()\n    if way[-1] == "E":\n        print(" to ".join(way))\n        break\n    for place in roads[way[-1]]:\n        if place not in seen:\n            seen.add(place)\n            ways.append(way + [place])']
    ],
    mistake: ['# search for 45, which is not in the tree\nwhile node.value != 45:\n    node = node.left if 45 < node.value else node.right', 'The search reaches the end of a branch, where node is None. None has no value, so Python stops with an AttributeError. Write while node is not None and node.value != 45:'],
    teach: { open: 'Look at a real tree. From the trunk you choose a branch, then a smaller branch, until you find the leaf. You never walk past all the leaves. Now turn the tree upside down, and you have the tree of a programmer.',
      ask: { 3: 'We want to add 40. Is it smaller or larger than 50? And then, smaller or larger than 30?', 5: 'We are at 50 and looking for 40. Which branch do we take?' },
      close: 'A tree has branches, and a graph has roads in all directions. In a search tree, every step tells you which side you can skip.' },
    learn: [['W3Schools: binary search trees', W3 + 'python_dsa_binarysearchtrees.asp'], ['W3Schools: graphs', W3 + 'python_dsa_graphs.asp'], ['Python: graphlib', PYDOC + 'library/graphlib.html']],
    qs: [
      { t: 'mc', q: 'A binary search tree has 50 at the root. Where does 65 go?', o: ['To the left of 50', 'To the right of 50', 'Above 50', 'Anywhere'], a: 1, why: 'Larger values go to the right.' },
      { t: 'out', q: 'What does this print?', code: 'friends = {"Ana": ["Ben", "Carla"], "Ben": ["Ana"], "Carla": ["Ana"]}\nprint(len(friends["Ana"]))', a: '2', why: 'Ana has two neighbors in this graph: Ben and Carla.' },
      { t: 'mc', q: 'Which of these is best described by a graph, and not by a tree?', o: ['Folders on your computer', 'Bus stops and the routes between them', 'The chapters and sections of a book', 'The menu of a program'], a: 1, why: 'Routes can go in circles and connect any two stops. In a tree, every item has only one parent.' },
      { t: 'mc', q: 'Why do you remember the places you have already seen when you walk through a graph?', o: ['To save memory', 'Otherwise you could walk in circles forever', 'To sort the places', 'Python requires it'], a: 1, why: 'Roads can lead back to a place you came from.' }
    ],
    task: { q: 'Write a function reachable(roads, start) that returns a set with all the places you can reach from start. The start itself belongs to it too. roads is a dictionary that gives a list of neighbors for each place.', start: 'roads = {\n    "A": ["B", "C"],\n    "B": ["A"],\n    "C": ["D"],\n    "D": ["C"],\n    "E": ["F"],\n    "F": ["E"]}\n\ndef reachable(roads, start):\n    # your code here\n    pass\n\nprint(sorted(reachable(roads, "A")))', hint: 'Keep a set named seen and a list named todo, both with start. While todo is not empty, take one place out. Put each neighbor that is not in seen into both.',
      sol: 'roads = {\n    "A": ["B", "C"],\n    "B": ["A"],\n    "C": ["D"],\n    "D": ["C"],\n    "E": ["F"],\n    "F": ["E"]}\n\ndef reachable(roads, start):\n    seen = {start}\n    todo = [start]\n    while todo:\n        place = todo.pop()\n        for neighbor in roads[place]:\n            if neighbor not in seen:\n                seen.add(neighbor)\n                todo.append(neighbor)\n    return seen\n\nprint(sorted(reachable(roads, "A")))',
      check: R`f=ns.get("reachable")
assert callable(f), "Define a function named reachable."
G={"A":["B","C"],"B":["A"],"C":["D"],"D":["C"],"E":["F"],"F":["E"]}
for g,a,w in [(G,"A",{"A","B","C","D"}),(G,"E",{"E","F"}),({"X":[]},"X",{"X"}),({"P":["Q"],"Q":["R"],"R":["S"],"S":["P"]},"Q",{"P","Q","R","S"})]:
    try: r=f(g,a)
    except RecursionError: raise AssertionError("Your function walks in circles. Remember the places it has already seen.")
    assert r is not None, "reachable should give back a set. Did you forget return?"
    assert isinstance(r,(set,frozenset)), "reachable should give back a set, not a %s." % type(r).__name__
    assert r==w, "From %s you can reach %s, but your answer is %s." % (a,sorted(w),sorted(r))` }
  });
}

/* ---------- MORE CHARTS ---------- */
{
  const X = [22, 44, 66, 88], T = [28, 31, 30, 33], Y = t => 80 - (t - 27) * 9, D = ['Mon', 'Tue', 'Wed', 'Thu'];
  const ax = [n('dx', '', 52, 86, 'lab'), ...D.map((d, i) => n('d' + i, d, X[i], 92, 'lab'))], pts = (c = '') => T.map((t, i) => n('p' + i, '', X[i], Y(t), c, 3.5, 6)), ln = h => [0, 1, 2].map(i => ['l' + i, X[i], Y(T[i]), X[i + 1], Y(T[i + 1]), h ? 'hotline' : '']), A = [['ay', 12, 14, 12, 86], ['az', 12, 86, 96, 86]];
  add({
    name: 'More charts', title: 'The right chart for every question', need: 20,
    intro: 'You can already draw bars. Now you will add line charts, scatter plots, histograms and pie charts, and put several charts next to each other. The question you ask decides which chart you need.',
    code: PLT + '\ndays = ["Mon", "Tue", "Wed", "Thu"]\ntemps = [28, 31, 30, 33]\nplt.plot(days, temps, marker="o", linestyle="--")\nplt.title("Temperature")\nplt.ylabel("Degrees")\nplt.grid()\nplt.show()', noRun: true,
    steps: [
      s([3, 4], 'Four days and four temperatures. Our question is: how does it change over time?', [...ax, ...T.map((t, i) => n('v' + i, t, X[i], 76, 'hot', 11))], '', A),
      s(5, 'A change over time asks for a line chart. plot() puts a point at each value. marker="o" makes the points round.', [...ax, ...pts('hot')], '', A),
      s(5, 'Then it connects the points. linestyle="--" gives a dashed line, and without it you get a solid one.', [...ax, ...pts()], '', [...A, ...ln(1)]),
      s([6, 7], 'A title and a label tell the reader what they see. A chart without them is a riddle.', [...ax, ...pts(), n('ti', 'Temperature', 52, 7, 'hot', 34), n('yl', 'Degrees', 12, 7, 'lab')], '', [...A, ...ln()]),
      s(8, 'grid() adds thin lines, so it is easier to read the values.', [...ax, ...pts(), n('ti', 'Temperature', 52, 7, '', 34), n('yl', 'Degrees', 12, 7, 'lab')], '', [...A, ...ln(), ...[26, 44, 62].map((y, i) => ['g' + i, 12, y, 96, y])]),
      s(9, 'show() opens the finished chart. Always call it last.', [...ax, ...pts('good'), n('ti', 'Temperature', 52, 7, 'good', 34), n('yl', 'Degrees', 12, 7, 'lab')], '', [...A, ...ln(1)])
    ],
    notes: [
      ['Scatter plot: do two things belong together?', 'Each point is one student. When the points rise from left to right, more hours go together with a higher score.', PLT + '\nhours = [1, 2, 3, 5, 6, 8]\nscores = [50, 58, 61, 74, 80, 91]\nplt.scatter(hours, scores, color="green")\nplt.xlabel("Hours")\nplt.ylabel("Score")\nplt.show()'],
      ['Histogram: how is one thing spread?', 'It puts the values into groups, called bins, and shows how many values are in each group.', PLT + '\nages = [12, 13, 13, 14, 14, 14, 15, 15, 17]\nplt.hist(ages, bins=5)\nplt.xlabel("Age")\nplt.ylabel("Students")\nplt.show()'],
      ['Pie chart: parts of a whole', 'Use it for a few parts only, because people find it hard to compare the slices. A bar chart is often clearer.', PLT + '\nplt.pie([50, 30, 20], labels=["Bus", "Walk", "Car"], autopct="%d%%")\nplt.title("How students come to school")\nplt.show()'],
      ['Several charts in one picture', 'subplot(1, 2, 1) means: one row, two columns, and this is chart number 1. Use label and legend() when one chart has more than one line.', PLT + '\nplt.figure(figsize=(8, 3))\nplt.subplot(1, 2, 1)\nplt.plot([1, 2, 3], [5, 7, 6], label="2026")\nplt.plot([1, 2, 3], [6, 8, 9], label="2027")\nplt.legend()\nplt.subplot(1, 2, 2)\nplt.bar(["A", "B"], [3, 5])\nplt.show()']
    ],
    mistake: [PLT + 'plt.plot([1, 2, 3])\nplt.show()\nplt.title("Sales")', 'The chart was already shown, so the title comes too late and goes to a new empty chart. Write everything first, and show() last.'],
    teach: { open: 'If somebody asks you how tall the students in your class are, and you read out forty numbers, nobody will remember anything. But one good picture gives the answer in a second. The trick is to choose the right picture.',
      ask: { 1: 'The temperature of four days, one after the other. Which chart would you choose: bars, a line, or a pie?', 3: 'Imagine somebody finds this chart on the floor. What is missing?' },
      close: 'A line for change over time, a scatter plot for two things together, a histogram for the spread, and a pie only for a few parts of a whole.' },
    learn: [['Matplotlib: plot types', 'https://matplotlib.org/stable/plot_types/index.html'], ['W3Schools: Matplotlib', W3 + 'matplotlib_intro.asp'], ['W3Schools: subplot', W3 + 'matplotlib_subplot.asp']],
    qs: [
      { t: 'mc', q: 'You want to know if taller students also have larger shoes. Which chart fits best?', o: ['A pie chart', 'A scatter plot', 'A histogram', 'A line chart of the names'], a: 1, why: 'A scatter plot shows two numbers of every student at the same time.' },
      { t: 'mc', q: 'You have the ages of 500 visitors and want to see which ages are common. Which chart fits best?', o: ['A histogram', 'A pie chart with 500 slices', 'A scatter plot', 'A line chart'], a: 0, why: 'A histogram puts the ages into groups and counts them.' },
      { t: 'mc', q: 'What does plt.subplot(2, 1, 2) select?', o: ['The second chart of two, one above the other', 'The second chart of two, side by side', 'Two charts with one line each', 'A chart that is twice as large'], a: 0, why: 'Two rows and one column, and then chart number 2. That is the lower one.' },
      { t: 'fill', q: 'Fill the blank so the chart counts the values in groups, and this prints 4.0.', code: PLT + 'counts, edges, bars = plt.___([1, 1, 2, 9], bins=2)\nprint(counts.sum())', a: ['hist'], exp: '4.0', why: 'hist() counts how many values fall into each bin. All 4 values are counted.' }
    ],
    task: { q: 'Draw two charts side by side in one picture. On the left, a line chart of sales for the months, with markers. On the right, a histogram of ages. Give both charts a title.', start: PLT + '\nmonths = ["Jan", "Feb", "Mar", "Apr"]\nsales = [120, 150, 90, 180]\nages = [12, 13, 13, 14, 14, 14, 15, 15, 17]\n\nplt.figure(figsize=(9, 3))\n# your two charts here\n\nplt.show()', hint: 'Start the left one with plt.subplot(1, 2, 1) and use plt.plot(months, sales, marker="o"). Start the right one with plt.subplot(1, 2, 2) and use plt.hist(ages).',
      sol: PLT + '\nmonths = ["Jan", "Feb", "Mar", "Apr"]\nsales = [120, 150, 90, 180]\nages = [12, 13, 13, 14, 14, 14, 15, 15, 17]\n\nplt.figure(figsize=(9, 3))\nplt.subplot(1, 2, 1)\nplt.plot(months, sales, marker="o")\nplt.title("Sales")\nplt.subplot(1, 2, 2)\nplt.hist(ages, bins=5)\nplt.title("Ages")\n\nplt.show()',
      check: R`import matplotlib.pyplot as plt
F=[f for f in map(plt.figure,plt.get_fignums()) if f.axes]
assert F, "Nothing was drawn yet. Start with plt.subplot(1, 2, 1)."
A=F[0].axes
assert len(A)==2, "The picture should have two charts, but it has %d. Use plt.subplot(1, 2, 1) and plt.subplot(1, 2, 2)." % len(A)
A=sorted(A,key=lambda a:a.get_position().x0); l,r=A
assert l.get_position().x1<=r.get_position().x0+.01, "The charts are above each other. For side by side, use one row and two columns."
assert l.lines, "The left chart should be a line chart. Use plt.plot(months, sales)."
assert [float(v) for v in l.lines[0].get_ydata()]==[120,150,90,180], "The line should show the sales: 120, 150, 90, 180."
names=[str(v) for v in l.lines[0].get_xdata()]; F[0].canvas.draw(); names+=[x.get_text() for x in l.get_xticklabels()]
assert all(m in names for m in ("Jan","Feb","Mar","Apr")), "Show the months below the line, with plt.plot(months, sales)."
assert str(l.lines[0].get_linestyle()) not in ("None",""," "), "The points are not connected. A line chart needs a line."
assert str(l.lines[0].get_marker()) not in ("None",""," "), "Add markers to the line, such as marker='o'."
assert r.patches and abs(sum(p.get_height() for p in r.patches)-9)<.01, "The right chart should be a histogram of all 9 ages. Use plt.hist(ages)."
assert l.get_title() and r.get_title(), "Give both charts a title with plt.title."` }
  });
}

/* ---------- SPREAD OF DATA ---------- */
{
  const V = [50, 60, 70, 80, 90], X = i => 14 + i * 18, row = (c = {}, y = 36, W = V, id = 'v') => W.map((v, i) => n(id + i, v, X(i), y, c[i] || '', 15));
  add({
    name: 'Spread of data', title: 'Where does one value stand?', need: 21,
    intro: 'A score of 80 says little by itself. Was it the best score, or the lowest one? Percentiles and z-scores tell you where a value stands among all the others. You will meet both in statistics and in machine learning.',
    code: 'import numpy as np\n\nscores = np.array([50, 60, 70, 80, 90])\nprint(np.percentile(scores, 50))\nprint(np.percentile(scores, 75))\n\nz = (scores - scores.mean()) / scores.std()\nprint(z.round(1))',
    steps: [
      s(3, 'Five scores, from low to high.', row()),
      s(4, 'The 50th percentile is the value in the middle. Half of the scores are at or below it. It is the same as the median.', [...row({ 2: 'hot' }), n('q', '50%', 50, 14, 'lab')], '70.0'),
      s(5, 'The 75th percentile is 80. About three quarters of the scores are at or below this point. Only 90 is higher.', [...row({ 3: 'hot', 4: 'bad' }), n('q', '75%', 68, 14, 'lab')], '70.0\n80.0'),
      s(7, 'Now the z-score. First we take away the mean, which is 70. Then we see how far every score is from the middle.', [...row(), ...row({ 2: 'hot' }, 68, ['-20', '-10', '0', '10', '20'], 'd')], '70.0\n80.0'),
      s(7, 'Then we divide by the standard deviation, which is about 14. That turns the distances into steps of the usual size.', [...row(), ...row({ 0: 'hot', 1: 'hot', 2: 'hot', 3: 'hot', 4: 'hot' }, 68, ['-1.4', '-0.7', '0', '0.7', '1.4'], 'd')], '70.0\n80.0'),
      s(8, 'A z-score of 0 is exactly average. 90 is 1.4 steps above it. Now you can also compare it with a test that has other points.', [...row({ 4: 'good' }), ...row({ 4: 'good' }, 68, ['-1.4', '-0.7', '0', '0.7', '1.4'], 'd')], '70.0\n80.0\n[-1.4 -0.7  0.   0.7  1.4]')
    ],
    notes: [
      ['The normal distribution', 'Heights and many measuring errors are spread like a bell: most values are near the middle, and very few are far away. About 68 percent lie within one standard deviation of the mean.', 'import numpy as np\n\nrng = np.random.default_rng(1)\nheights = rng.normal(160, 8, 10000)  # mean, spread, how many\nnear = (heights > 152) & (heights < 168)\nprint(round(near.mean() * 100), "percent")'],
      ['The mode: the most common value', 'The mode works for words too, and the mean does not.', 'import statistics\n\nprint(statistics.mode([7, 8, 8, 9]))\nprint(statistics.mode(["bus", "walk", "bus"]))'],
      ['Scaling for machine learning', 'Income can be 30000, and age only 30. Many models would listen only to the large number. StandardScaler turns every column into z-scores, so all columns count equally.', 'from sklearn.preprocessing import StandardScaler\n\npeople = [[20, 10000], [30, 30000], [40, 50000]]\nprint(StandardScaler().fit_transform(people).round(1))']
    ],
    mistake: ['# "You are in the 80th percentile."\n# "Oh no, only 80 points?"', 'A percentile is not a score in percent. The 80th percentile means that about 80 percent of the others did the same or worse. That can be a fine result, even with 60 points.'],
    teach: { open: 'A child comes home and says: I got 60 points! Should you be happy? If everybody else got 40, it is wonderful. If everybody else got 95, it is not. A number needs its neighbors, and that is what we will look at now.',
      ask: { 1: 'Five scores in order. Which one is exactly in the middle?', 5: 'The average is 70. What z-score do you expect for the score of 70?' },
      close: 'A percentile tells you how many others are below. A z-score tells you how many usual steps a value is away from the mean.' },
    learn: [['NumPy: percentile', 'https://numpy.org/doc/stable/reference/generated/numpy.percentile.html'], ['W3Schools: percentile', W3 + 'python_ml_percentile.asp'], ['W3Schools: normal data distribution', W3 + 'python_ml_normal_data_distribution.asp']],
    qs: [
      { t: 'mc', q: 'Your height is at the 90th percentile of your class. What does that mean?', o: ['You are 90 percent grown', 'About 90 percent of the class is as tall as you or shorter', 'About 90 percent of the class is taller', 'You are 190 cm tall'], a: 1, why: 'A percentile tells you how much of the group is at or below your value.' },
      { t: 'out', q: 'The mean is 50, and the standard deviation is 10. What is the z-score of 70?', code: 'mean = 50\nstd = 10\nprint((70 - mean) / std)', a: '2.0', alt: ['2'], why: '70 is 20 above the mean, and that is 2 steps of 10.' },
      { t: 'mc', q: 'In a normal distribution, where are most of the values?', o: ['Near the mean', 'At the two ends', 'Only above the mean', 'Spread evenly everywhere'], a: 0, why: 'The bell is highest in the middle, and very low at the ends.' },
      { t: 'fill', q: 'Fill the blank to get the most common value, so this prints 4.', code: 'import statistics\nprint(statistics.___([4, 2, 4, 9]))', a: ['mode'], exp: '4', why: 'The mode is the value that appears most often.' }
    ],
    task: { q: 'These are the minutes that students needed to get to school. Calculate the z-score of every value. Then put all the minutes with a z-score above 2 in a list named unusual, and print it.', start: 'import numpy as np\n\nminutes = np.array([10, 12, 15, 11, 14, 13, 12, 60, 10, 13])\n\n', hint: 'z = (minutes - minutes.mean()) / minutes.std(). Then minutes[z > 2] gives the values, and .tolist() makes a list.',
      sol: 'import numpy as np\n\nminutes = np.array([10, 12, 15, 11, 14, 13, 12, 60, 10, 13])\n\nz = (minutes - minutes.mean()) / minutes.std()\nunusual = minutes[z > 2].tolist()\nprint(unusual)',
      check: R`import numpy as np, re
u=ns.get("unusual")
assert u is not None, "Store the unusual values in a list named unusual."
try: u=[float(x) for x in u]
except TypeError: raise AssertionError("unusual should be a list, even with one value in it.")
assert not any(abs(x-2.97)<.05 for x in u), "unusual holds the z-score. Put the minutes in it, with minutes[z > 2]."
assert u==[60.0], "Only the value 60 has a z-score above 2. Yours is %s." % u
code="\n".join(x.split("#")[0] for x in src.splitlines())
assert re.search(r"mean|average|zscore|StandardScaler",code), "Calculate the z-scores with the mean and the standard deviation."
assert "60" in out, "Remember to print unusual."` }
  });
}

/* ---------- CLASSIFICATION ---------- */
{
  const P = [[120, 'lime'], [130, 'lime'], [150, 'lime'], [300, 'mango'], [320, 'mango'], [350, 'mango']], X = g => 10 + (g - 110) / 250 * 82;
  const YY = [60, 42, 60, 60, 42, 60];
  const pts = (c = {}) => P.map(([g, t], i) => n('p' + i, t === 'lime' ? 'L' : 'M', X(g), YY[i], c[i] || (t === 'lime' ? 'good' : 'bad'), 7)), ax = [n('a1', '120 g', 13, 82, 'lab'), n('a2', '350 g', 87, 82, 'lab'), n('a3', 'L = lime, M = mango', 50, 94, 'lab')], q = (t, c) => n('q', t, X(170), 22, c, 8);
  add({
    name: 'Classification', title: 'Teach a model to choose a class', need: 21,
    intro: 'Your first model predicted a number. Often you need a class instead: spam or not, ripe or not, lime or mango. This is called classification. One simple method asks: what are the nearest examples?',
    code: 'from sklearn.neighbors import KNeighborsClassifier\n\nweight = [[120], [130], [150], [300], [320], [350]]\nfruit = ["lime", "lime", "lime", "mango", "mango", "mango"]\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(weight, fruit)\nprint(model.predict([[170]])[0])',
    steps: [
      s([3, 4], 'Six pieces of fruit with their weight. We already know which ones are limes and which ones are mangoes.', [...ax, ...pts()], '', [['x', 8, 74, 94, 74]]),
      s(5, 'We choose the method: look at the 3 nearest neighbors.', [...ax, ...pts(), n('k', '3 neighbors', 74, 16, 'hot', 34)], '', [['x', 8, 74, 94, 74]]),
      s(6, 'fit() gives the examples to the model. This kind of model simply remembers them.', [...ax, ...pts(), n('k', '3 neighbors', 74, 16, '', 34)], '', [['x', 8, 74, 94, 74]]),
      s(7, 'Here is a new fruit of 170 grams. Which class is it?', [...ax, ...pts(), n('k', '3 neighbors', 74, 16, '', 34), q('?', 'hot')], '', [['x', 8, 74, 94, 74]]),
      s(7, 'The model looks for the three nearest examples. They weigh 150, 130 and 120 grams.', [...ax, ...pts({ 0: 'hot', 1: 'hot', 2: 'hot' }), n('k', '3 neighbors', 74, 16, '', 34), q('?', 'hot')], '', [['x', 8, 74, 94, 74], ...[0, 1, 2].map(i => ['l' + i, X(170), 29, X(P[i][0]), YY[i] - 7, 'hotline'])]),
      s(7, 'All three are limes, so the answer is lime. If they did not agree, the majority would win.', [...ax, ...pts(), n('k', '3 neighbors', 74, 16, '', 34), q('L', 'good')], 'lime', [['x', 8, 74, 94, 74]])
    ],
    notes: [
      ['Logistic regression gives a chance', 'In spite of its name, it chooses classes. It also tells you how sure it is.', 'from sklearn.linear_model import LogisticRegression\n\nhours = [[1], [2], [3], [6], [7], [8]]\npassed = [0, 0, 0, 1, 1, 1]\nmodel = LogisticRegression().fit(hours, passed)\nprint(model.predict([[7]])[0])\nprint(model.predict_proba([[7]])[0, 1] > 0.9)'],
      ['The confusion matrix', 'It shows which mistakes the model makes. Each row is the true class, and each column is the answer of the model. The correct answers are on the line from the top left to the bottom right.', 'from sklearn.metrics import confusion_matrix\n\ntrue = ["no", "no", "no", "yes", "yes"]\nmodel_says = ["no", "no", "yes", "yes", "yes"]\nprint(confusion_matrix(true, model_says))'],
      ['Test fairly, and choose the best setting', 'Cross validation tests the model several times, each time on a different part of the data. GridSearchCV does this for several settings and keeps the best one.', 'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import GridSearchCV, cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX, y = load_iris(return_X_y=True)\nprint(cross_val_score(KNeighborsClassifier(3), X, y, cv=5).mean() > 0.9)\nsearch = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 5, 15]}, cv=5)\nsearch.fit(X, y)\nprint(search.best_params_)'],
      ['Words must become numbers', 'A model calculates, so it cannot use the word red. get_dummies() makes one column for every possible word, with True or False in it.', 'import pandas as pd\n\ndf = pd.DataFrame({"color": ["red", "green", "red"]})\nprint(pd.get_dummies(df))']
    ],
    mistake: ['# 95 of 100 emails are not spam.\n# A model that always says "not spam":\nprint("accuracy:", 95 / 100)', '95 percent sounds great, but this model never finds any spam. When one class is rare, do not trust the accuracy alone. Look at the confusion matrix.'],
    teach: { open: 'You find a strange fruit at the market. You do not know its name, but it is as small and as light as the limes next to it. So you think: it is probably a lime. You looked at the nearest examples. That is exactly what this model does.',
      ask: { 4: 'The new fruit weighs 170 grams. Which three examples are the nearest ones?', 5: 'All three neighbors are limes. What will the model say?' },
      close: 'Regression gives a number, and classification gives a class. And do not only ask how often the model is right. Ask also which mistakes it makes.' },
    learn: [['scikit-learn: nearest neighbors', 'https://scikit-learn.org/stable/modules/neighbors.html'], ['scikit-learn: confusion matrix', 'https://scikit-learn.org/stable/modules/model_evaluation.html#confusion-matrix'], ['W3Schools: K-nearest neighbors', W3 + 'python_ml_knn.asp']],
    qs: [
      { t: 'mc', q: 'Which of these is a classification problem?', o: ['Predict the price of a house', 'Decide whether an email is spam', 'Predict the temperature tomorrow', 'Estimate how many minutes a trip takes'], a: 1, why: 'Spam or not spam are two classes. The other answers are numbers.' },
      { t: 'mc', q: 'A model uses 5 neighbors. Three are cats, and two are dogs. What does it say?', o: ['Dog', 'Cat', 'Both', 'It cannot decide'], a: 1, why: 'The majority wins: three against two.' },
      { t: 'out', q: 'What does this print?', code: 'true = ["a", "b", "b", "a"]\nmodel = ["a", "b", "a", "a"]\nright = 0\nfor i in range(4):\n    if true[i] == model[i]:\n        right += 1\nprint(right / len(true))', a: '0.75', why: 'The loop compares the two lists, one position at a time. Three of the four answers are right, so the accuracy is 0.75.' },
      { t: 'mc', q: 'What does a confusion matrix show that the accuracy does not?', o: ['How long the training took', 'Which classes are mixed up with each other', 'How many columns the data has', 'Which setting is best'], a: 1, why: 'Accuracy is one number. The matrix shows every kind of mistake.' }
    ],
    task: { q: 'The training data has the length and the width of leaves, and the name of the plant. Train a KNeighborsClassifier with 3 neighbors. Let it predict the plants of X_test, and store the answers in a list named guesses. Then store the part that is correct in accuracy, and print it.', start: 'from sklearn.neighbors import KNeighborsClassifier\n\nX_train = [[5, 1], [6, 1], [5, 2], [3, 6], [4, 7], [3, 7]]\ny_train = ["grass", "grass", "grass", "ivy", "ivy", "ivy"]\nX_test = [[6, 2], [4, 6], [5, 1], [4, 2]]\ny_test = ["grass", "ivy", "grass", "ivy"]\n\n', hint: 'After model.fit(X_train, y_train), use guesses = list(model.predict(X_test)). Then model.score(X_test, y_test) gives the part that is correct.',
      sol: 'from sklearn.neighbors import KNeighborsClassifier\n\nX_train = [[5, 1], [6, 1], [5, 2], [3, 6], [4, 7], [3, 7]]\ny_train = ["grass", "grass", "grass", "ivy", "ivy", "ivy"]\nX_test = [[6, 2], [4, 6], [5, 1], [4, 2]]\ny_test = ["grass", "ivy", "grass", "ivy"]\n\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(X_train, y_train)\nguesses = list(model.predict(X_test))\naccuracy = model.score(X_test, y_test)\nprint(accuracy)',
      check: R`import numpy as np
from sklearn.neighbors import KNeighborsClassifier
M=[v for v in ns.values() if isinstance(v,KNeighborsClassifier)]
assert M, "Make a model with KNeighborsClassifier(n_neighbors=3)."
assert any(m.n_neighbors==3 for m in M), "Use 3 neighbors."
assert any(getattr(m,"n_samples_fit_",0)==6 for m in M), "Train the model with fit(X_train, y_train). The test data is only for checking."
g=ns.get("guesses")
assert g is not None, "Store the predictions for X_test in guesses."
assert [str(x) for x in np.ravel(g)]==["grass","ivy","grass","grass"], "guesses should have the predictions for the four leaves in X_test. Yours is %s." % [str(x) for x in np.ravel(g)]
a=ns.get("accuracy")
assert a is not None, "Store the part that is correct in accuracy."
assert abs(float(a)-.75)<1e-9, "Three of the four answers are right, so accuracy should be 0.75. Yours is %s." % a
assert "0.75" in out, "Remember to print accuracy."` }
  });
}

/* ---------- GROUPS AND BETTER MODELS ---------- */
{
  const P = [[0, 1], [3, 0], [3, 4], [7, 7], [10, 6], [7, 10]], X = a => 8 + a * 8.4, Y = b => 86 - b * 7.6, pts = (a = '', b = '') => P.map(([x, y], i) => n('p' + i, '', X(x), Y(y), i < 3 ? a : b, 4, 7)), ct = (x1, y1, x2, y2, c = 'hot') => [n('c1', '+', X(x1), Y(y1), c, 6), n('c2', '+', X(x2), Y(y2), c, 6)];
  add({
    name: 'Groups in data', title: 'Find groups without an answer key', need: 21,
    intro: 'So far, every example had the right answer next to it. But often nobody has sorted the data yet. Clustering looks for groups by itself: points that are close together belong together.',
    code: 'from sklearn.cluster import KMeans\n\npoints = [[0, 1], [3, 0], [3, 4], [7, 7], [10, 6], [7, 10]]\nmodel = KMeans(n_clusters=2, n_init=10, random_state=0)\ngroups = model.fit_predict(points)\nprint(groups[0] == groups[1])\nprint(groups[0] == groups[3])',
    steps: [
      s(3, 'Six points. Nobody has told us which ones belong together.', pts()),
      s(4, 'We ask for two groups. The method is called K-means, and K is the number of groups.', [...pts(), n('k', 'K = 2', 20, 14, 'hot', 20)]),
      s(5, 'It starts with two centers at a first guess. They do not have to be good yet.', [...pts(), ...ct(4.5, 2, 5.5, 5)]),
      s(5, 'Every point joins the nearest center. Now there are two groups.', [...pts('good', 'bad'), ...ct(4.5, 2, 5.5, 5)], '', [...[0, 1, 2].map(i => ['l' + i, X(4.5), Y(2), X(P[i][0]), Y(P[i][1])]), ...[3, 4, 5].map(i => ['l' + i, X(5.5), Y(5), X(P[i][0]), Y(P[i][1])])]),
      s(5, 'Then each center moves to the middle of its group. These steps repeat until nothing changes any more.', [...pts('good', 'bad'), ...ct(2, 1.67, 8, 7.67)]),
      s(6, 'The first two points are in the same group.', [...pts('good', 'bad'), ...ct(2, 1.67, 8, 7.67, ''), n('t', 'same group', 66, 78, 'good', 30)], 'True'),
      s(7, 'The first point and the fourth one are in different groups. The computer found that without any answers.', [...pts('good', 'bad'), ...ct(2, 1.67, 8, 7.67, ''), n('t', 'different', 70, 66, 'bad', 28)], 'True\nFalse', [['l', X(0), Y(1), X(7), Y(7)]])
    ],
    notes: [
      ['Groups inside groups', 'Hierarchical clustering starts with every point alone, and then joins the two nearest groups again and again. It stops when it has the number of groups you want.', 'from sklearn.cluster import AgglomerativeClustering\n\npoints = [[1, 2], [2, 1], [8, 7], [9, 8]]\ngroups = AgglomerativeClustering(n_clusters=2).fit_predict(points)\nprint(groups[0] == groups[1], groups[0] == groups[2])'],
      ['More than one column', 'Real predictions use several facts at once. Give the model one list per example. This is called multiple regression.', 'from sklearn.linear_model import LinearRegression\n\n# size in square meters, number of rooms\nX = [[50, 2], [60, 2], [80, 3], [100, 4]]\nprice = [110, 130, 175, 220]\nmodel = LinearRegression().fit(X, price)\nprint(model.predict([[70, 3]]).round())'],
      ['When a straight line does not fit', 'Polynomial regression draws a curve. The number 2 means a curve with one bend. Do not choose a high number, or the curve only memorizes your points.', 'import numpy as np\n\nx = [1, 2, 3, 4, 5]\ny = [1, 4, 9, 16, 25]\ncurve = np.poly1d(np.polyfit(x, y, 2))\nprint(round(curve(6), 1))'],
      ['Ask many models', 'Bagging trains many models, each on a different random part of the data, and lets them vote. The mistakes of single models often cancel each other out.', 'from sklearn.datasets import load_iris\nfrom sklearn.ensemble import BaggingClassifier\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_iris(return_X_y=True)\nA, B, a, b = train_test_split(X, y, random_state=1)\nmodel = BaggingClassifier(n_estimators=20, random_state=1).fit(A, a)\nprint(model.score(B, b) > 0.85)']
    ],
    mistake: ['groups = model.fit_predict(points)\n# "Group 1 is better than group 0."', 'The numbers 0 and 1 are only names, and they can be swapped the next time. K-means does not know what a group means. You must look at the points and decide that yourself.'],
    teach: { open: 'Empty a box of mixed buttons on the table, and ask a small child to sort them. Nobody says what the groups should be. Still, soon there will be a pile of small ones and a pile of large ones. Today the computer is that child.',
      ask: { 3: 'Every point joins the nearest center. Which three points will go together?', 6: 'The fourth point is at the top right. Is it in the same group as the first point?' },
      close: 'Clustering finds groups without answers. You choose how many groups, and you must find out what they mean.' },
    learn: [['scikit-learn: clustering', 'https://scikit-learn.org/stable/modules/clustering.html'], ['W3Schools: K-means', W3 + 'python_ml_k-means.asp'], ['W3Schools: multiple regression', W3 + 'python_ml_multiple_regression.asp']],
    qs: [
      { t: 'mc', q: 'What is the difference between classification and clustering?', o: ['Clustering needs examples with the right answers', 'Classification learns from examples with answers, and clustering has no answers', 'They are two names for the same thing', 'Clustering works only with text'], a: 1, why: 'For classification, somebody must label the examples first. Clustering looks for groups by itself.' },
      { t: 'mc', q: 'What does the K in K-means stand for?', o: ['The number of points', 'The number of groups', 'The number of columns', 'The number of mistakes'], a: 1, why: 'You choose K, and the method makes that many groups.' },
      { t: 'mc', q: 'K-means puts a customer in group 2. What does the number 2 tell you?', o: ['The customer is the second best', 'Only that the customer is together with the others in group 2', 'The customer bought two things', 'The customer is new'], a: 1, why: 'The number is only a name. You must look at the group to find out what it means.' },
      { t: 'mc', q: 'A straight line fits your points badly, because they follow a curve. What can you try?', o: ['Polynomial regression', 'Removing all the points that do not fit', 'A pie chart', 'Sorting the points'], a: 0, why: 'A polynomial of degree 2 or 3 can follow a simple curve.' }
    ],
    task: { q: 'A shop knows for each customer the visits per month and the money spent. Use KMeans to make 2 groups, and store the result in groups. Then make a sorted list named sizes with the number of customers in each group, and print it.', start: 'from sklearn.cluster import KMeans\n\ncustomers = [[1, 10], [2, 15], [1, 12], [9, 90], [10, 95], [2, 11], [8, 85]]\n\n', hint: 'groups = list(KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(customers)). Then use sorted([groups.count(0), groups.count(1)]).',
      sol: 'from sklearn.cluster import KMeans\n\ncustomers = [[1, 10], [2, 15], [1, 12], [9, 90], [10, 95], [2, 11], [8, 85]]\n\nmodel = KMeans(n_clusters=2, n_init=10, random_state=0)\ngroups = list(model.fit_predict(customers))\nsizes = sorted([groups.count(0), groups.count(1)])\nprint(sizes)',
      check: R`g=ns.get("groups")
assert g is not None, "Store the group numbers in a variable named groups."
try: g=[int(x) for x in g]
except TypeError: raise AssertionError("groups should have one number for each customer. Use fit_predict(customers).")
assert len(g)==7, "groups should have 7 numbers, one for each customer. It has %d." % len(g)
assert len(set(g))==2, "Make exactly 2 groups, with n_clusters=2. Yours has %d." % len(set(g))
assert g[0]==g[1]==g[2]==g[5] and g[3]==g[4]==g[6], "Customers with few visits should be together, and those with many visits too. Give KMeans the whole list customers."
z=ns.get("sizes")
assert z is not None, "Store the sizes of the groups in a list named sizes."
assert [int(x) for x in z]==[3,4], "sizes should be [3, 4], from small to large. Yours is %s." % [int(x) for x in z]
assert "3" in out and "4" in out, "Remember to print sizes."` }
  });
}
}
