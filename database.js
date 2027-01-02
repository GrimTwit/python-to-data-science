// The database lessons (#/database): DDL, DML, DCL and TCL. They practice in a real MySQL database, so they have steps for the computer (pc) instead of a code box.
// The lessons come from the course database-languages (lessons.js there). Change both when you correct something.
var course_database = (() => {
// Course content. Each lesson: intro, animation (code + steps), notes, mistake, pc (steps on the learner's computer), questions, challenge.
// n(id, text, x, y, class, width, height): one shape on the animation stage. x/y are % of the stage.
const n = (id, t, x, y, c = '', w, h) => ({ id, t: String(t), x, y, c, w, h });
// s(code line(s), caption, shapes, screen text so far, drawn lines)
const s = (at, say, nodes, out = '', lines = []) => ({ at: [].concat(at), say, nodes, out, lines });
// Steps on the computer. cmd: PowerShell. sql: typed in the MySQL window as root. as: another user. fails: this is supposed to give an error.
const LESSONS = [];
const MYSQL = 'C:\\xampp\\mysql\\bin\\mysql.exe -u root';
// A small table: one zone with rows of text. rows: [id, text, class]
const table = (name, x, w, rows, top = 30, gap = 16) => [n('z' + name, name, x, 50, 'zone', w, 86), ...rows.map(([id, t, c], i) => n(id, t, x, top + i * gap, c || ''))];
const link = (x1, y1, x2, y2, c = 'hotline') => [['l', x1, y1, x2, y2, c]];

/* ---------- 1 START ---------- */
{
  const L = [['DDL', 'builds tables'], ['DML', 'works with rows'], ['DCL', 'gives permission'], ['TCL', 'saves or undoes']];
  const r = h => L.flatMap(([a, b], i) => [n('a' + i, a, 22, 17 + i * 22, i === h ? 'hot' : ''), n('b' + i, b, 65, 17 + i * 22, i === h ? 'good' : h < 0 || i < h ? '' : 'gone')]);
  const l = i => link(30, 17 + i * 22, 44, 17 + i * 22);
  LESSONS.push({
    name: 'Start', title: 'Meet the four database languages', stage: 'Set up',
    intro: 'A database keeps information in tables. You talk to it with SQL. The commands of SQL are in four groups, often called the four database languages: DDL, DML, DCL and TCL.',
    teach: { open: 'Welcome. Four short names, DDL, DML, DCL and TCL, can sound difficult. After this lesson you will know what each one is for.', ask: { 3: 'Somebody should read the tasks, but not change them. Which group do you think handles that?' }, close: 'D D L builds. D M L works with the data. D C L controls who may do what. T C L saves or undoes.' },
    code: 'CREATE TABLE tasks (...);          -- DDL\nINSERT INTO tasks (...) VALUES ...; -- DML\nGRANT SELECT ON tasks TO ...;      -- DCL\nCOMMIT;                            -- TCL',
    steps: [
      s([], 'Here is one command from each group. Let us see what each group does.', r(-1)),
      s(1, 'DDL means Data Definition Language. It builds and changes the structure, such as a table.', r(0), '', l(0)),
      s(2, 'DML means Data Manipulation Language. It works with the rows inside the tables.', r(1), '', l(1)),
      s(3, 'DCL means Data Control Language. It decides what each user may do.', r(2), '', l(2)),
      s(4, 'TCL means Transaction Control Language. It keeps a group of changes together, and saves or undoes them.', r(3), '', l(3))
    ],
    notes: [
      ['Where does SELECT belong?', 'In this course SELECT is part of DML. Some books give it its own group, called DQL, the Data Query Language. Both are common, so follow your teacher in an exam.', 'SELECT * FROM tasks;'],
      ['End every command with a semicolon', 'MySQL waits until it sees one. If you see a small arrow, it is still waiting, so type a semicolon and press Enter. If the arrow has a quote in front of it, you forgot to close a quote. Type the quote and a semicolon, and start that command again.', 'SHOW DATABASES;'],
      ['Capital letters are a habit', 'SQL commands work in small letters too. Many people write them in capitals, so they are easy to see.', 'select * from tasks;\nSELECT * FROM tasks;']
    ],
    mistake: ['SHOW DATABASES\n    ->', 'The semicolon is missing, so nothing happens yet. Type a semicolon on the new line and press Enter.'],
    learn: [['MariaDB: SQL statements', 'https://mariadb.com/kb/en/sql-statements/'], ['MySQL: SQL statements', 'https://dev.mysql.com/doc/refman/8.0/en/sql-statements.html']],
    pc: [
      { t: 'Open the XAMPP Control Panel and press Start next to MySQL. If it already says Stop, or if it says that port 3306 is in use by MySQL, it is running already.' },
      { t: 'Open PowerShell and start the MySQL window. You type all SQL of this course there.', cmd: MYSQL },
      { t: 'Look at the databases you already have. Do not change them. This course uses its own.', sql: 'SHOW DATABASES;' },
      { t: 'Make a practice database and go into it.', sql: 'CREATE DATABASE IF NOT EXISTS sql_practice CHARACTER SET utf8mb4;\nUSE sql_practice;' }
    ],
    qs: [
      { t: 'mc', q: 'Which language builds and changes tables?', o: ['DDL', 'DML', 'DCL', 'TCL'], a: 0, why: 'DDL is the Data Definition Language. It defines the structure.' },
      { t: 'mc', q: 'Which language does this command belong to?', code: "INSERT INTO tasks (title) VALUES ('Clean the lab');", o: ['DML', 'DDL', 'DCL', 'TCL'], a: 0, why: 'It adds a row, and working with rows is the job of DML.' },
      { t: 'mc', q: 'You want to stop a user from deleting rows. Which language do you need?', o: ['DCL', 'DDL', 'DML', 'TCL'], a: 0, why: 'DCL controls what each user may do.' },
      { t: 'fill', q: 'Type the three letters. Which language saves or undoes a group of changes?', code: '___', a: ['TCL', 'tcl'], why: 'TCL is the Transaction Control Language.' },
      { t: 'mc', q: 'You typed a command and only see a small arrow. What should you do?', o: ['Type a semicolon and press Enter', 'Restart the computer', 'Make a new database', 'Wait ten minutes'], a: 0, why: 'MySQL is waiting for the end of the command.' }
    ],
    task: { q: 'Close the MySQL window by typing exit. Open it again and go back into your practice database. Then press the check button.', hint: 'You need two things: the PowerShell command that starts MySQL, and USE with the name of the database.', sol: [{ cmd: MYSQL }, { sql: 'USE sql_practice;' }] }
  });
}

/* ---------- 2 CREATE ---------- */
{
  const col = (k, h) => [['c0', 'id'], ['c1', 'name'], ['c2', 'budget']].slice(0, k).map(([i, t], j) => n(i, t, 46 + j * 18, 34, j === h ? 'hot' : 'good')), z = n('zt', 'departments', 64, 50, 'zone', 62, 80);
  LESSONS.push({
    name: 'Create', title: 'DDL: create a table', stage: 'DDL',
    intro: 'DDL starts with CREATE. Before you can store anything, you describe the table: its name, its columns, and what kind of value fits in each column.',
    teach: { open: 'Think of an empty form on paper. Before anybody can fill it in, someone has to draw the boxes. In a database, D D L draws the boxes.', ask: { 3: 'The next column is for money. Would you use a whole number, or a number with decimals?' }, close: 'Create table, a name, and then the columns. Every column has a name and a type.' },
    code: 'CREATE TABLE departments (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(50) NOT NULL UNIQUE,\n    budget DECIMAL(10,2) NOT NULL DEFAULT 0\n);',
    steps: [
      s(1, 'The first line gives the table its name. The columns come between the brackets.', [z]),
      s(2, 'id is the number of each row. MySQL counts for you, and the primary key makes sure that no number is used twice.', [z, ...col(1, 0), n('t', 'INT', 17, 34, 'hot')], '', link(23, 34, 40, 34)),
      s(3, 'name is text with up to 50 characters. It may not be empty, and two departments cannot have the same name.', [z, ...col(2, 1), n('t', 'VARCHAR(50)', 17, 34, 'hot')]),
      s(4, 'budget is money. DECIMAL keeps two digits after the point, and a new department starts with zero.', [z, ...col(3, 2), n('t', 'DECIMAL', 17, 34, 'hot')]),
      s(5, 'The table is ready. It has columns, but no rows yet.', [z, ...col(3), n('e', 'no rows yet', 64, 64, 'lab')], 'Query OK, 0 rows affected')
    ],
    notes: [
      ['The types you need most', 'INT is for whole numbers, VARCHAR for short text, TEXT for long text, DATE for dates, and DECIMAL for money.', 'seats INT\nstart_date DATE'],
      ['Rules protect your data', 'NOT NULL means the value is required. UNIQUE means no doubles. DEFAULT fills in a value when you give none. Some XAMPP versions are not strict: they store an empty text and only show a warning when you forget a required value.', "status VARCHAR(20) DEFAULT 'pending'"],
      ['Look at what you made', 'DESCRIBE shows the columns of one table. SHOW TABLES lists all tables.', 'SHOW TABLES;\nDESCRIBE departments;']
    ],
    mistake: ['CREATE TABLE rooms (\n    id INT,\n    name VARCHAR(50),\n);', 'There is a comma after the last column. MySQL expects another column after it, and gives a syntax error near the closing bracket.'],
    learn: [['MariaDB: CREATE TABLE', 'https://mariadb.com/kb/en/create-table/'], ['MariaDB: Data types', 'https://mariadb.com/kb/en/data-types/']],
    pc: [
      { t: 'Create the table. You can paste all the lines at once.', sql: 'CREATE TABLE departments (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(50) NOT NULL UNIQUE,\n    budget DECIMAL(10,2) NOT NULL DEFAULT 0\n);' },
      { t: 'Look at the result.', sql: 'DESCRIBE departments;' }
    ],
    qs: [
      { t: 'mc', q: 'Which type is best for a price such as 149.50?', o: ['DECIMAL(10,2)', 'INT', 'DATE', 'TEXT'], a: 0, why: 'DECIMAL keeps the digits after the point exactly. INT would round the price to a whole number.' },
      { t: 'mc', q: 'What does NOT NULL mean?', o: ['The column must have a value', 'The value must be zero', 'The value cannot be changed', 'The column is hidden'], a: 0, why: 'NULL means no value, so NOT NULL makes the value required.' },
      { t: 'fill', q: 'Fill the blank to make a new table.', code: '___ TABLE books (\n    title VARCHAR(100)\n);', a: ['CREATE', 'create'], why: 'CREATE TABLE is the DDL command that makes a table.' },
      { t: 'mc', q: 'What does UNIQUE do for a column with email addresses?', o: ['It refuses the same address twice', 'It sends an email', 'It sorts the addresses', 'It makes them capital letters'], a: 0, why: 'With UNIQUE, two rows cannot have the same value in that column.' },
      { t: 'order', q: 'Put the lines in order to create a table.', lines: ['CREATE TABLE pets (', '    id INT PRIMARY KEY,', '    name VARCHAR(30)', ');'], why: 'The line with a comma comes first, because the last column has no comma.' }
    ],
    task: { q: 'Create a table named rooms with three columns: id (a primary key that counts by itself), name (text, required) and seats (a whole number).', hint: 'Copy the departments table and change the names. The last column has no comma after it.', sol: [{ sql: 'CREATE TABLE rooms (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(50) NOT NULL,\n    seats INT\n);' }] }
  });
}

/* ---------- 3 KEYS ---------- */
{
  const D = h => [['d1', '1  IT', h === 0 ? 'hot' : ''], ['d2', '2  HR', h === 1 ? 'hot' : ''], ['d3', '3  Finance', '']];
  const E = (k, c = '') => [['e1', 'Ana   1', ''], ['e2', 'Liza  2', ''], ['e3', 'Ben   9', c]].slice(0, k);
  const t = (h, k, c) => [...table('departments', 24, 40, D(h)), ...table('employees', 76, 40, E(k, c))];
  LESSONS.push({
    name: 'Keys', title: 'DDL: connect tables with keys', stage: 'DDL',
    intro: 'Real data is connected: every employee belongs to a department. You do not copy the department into every row. You store its number, and a foreign key makes sure that the number really exists.',
    teach: { open: 'Imagine writing the full department address next to every employee. If it changes, you must correct a hundred rows. There is a better way: store it once, and point to it.', ask: { 4: 'Ben should go to department 9. Look at the departments. Will MySQL accept that?' }, close: 'The primary key names a row. The foreign key points to a row in another table. MySQL guards the connection.' },
    code: 'CREATE TABLE employees (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    full_name VARCHAR(100) NOT NULL,\n    department_id INT NOT NULL,\n    FOREIGN KEY (department_id) REFERENCES departments(id)\n);',
    steps: [
      s([], 'The departments table exists. Each department has its own number.', t(-1, 0)),
      s(4, 'Every employee gets a column for the number of the department.', [...t(-1, 0), n('c', 'department_id', 76, 30, 'hot')]),
      s(5, 'The foreign key says: this number must exist in the id column of departments.', t(0, 1), '', link(37, 30, 65, 30)),
      s(5, 'Liza works in department 2, and department 2 exists. MySQL accepts the row.', t(1, 2), 'Query OK, 1 row affected', link(37, 46, 65, 46)),
      s(5, 'Department 9 does not exist, so MySQL refuses the row. Your data stays correct.', t(-1, 3, 'bad'), 'ERROR 1452: a foreign key constraint fails', link(50, 62, 65, 62, 'gap'))
    ],
    notes: [
      ['Create the parent table first', 'A foreign key can only point to a table that already exists. So departments comes before employees.', '1. departments\n2. employees\n3. tasks'],
      ['The types must match', 'If id is INT, then the column that points to it must be INT too.', 'id INT\ndepartment_id INT'],
      ['It also protects the parent', 'You cannot delete a department while employees still point to it. You can choose another rule with ON DELETE.', 'ON DELETE SET NULL']
    ],
    mistake: ['DROP TABLE departments;\n-- Cannot delete or update a parent row', 'The employees table still points to departments, so MySQL refuses. Remove the table that points first.'],
    learn: [['MariaDB: Foreign keys', 'https://mariadb.com/kb/en/foreign-keys/']],
    pc: [
      { t: 'Create the employees table.', sql: 'CREATE TABLE employees (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    full_name VARCHAR(100) NOT NULL,\n    department_id INT NOT NULL,\n    FOREIGN KEY (department_id) REFERENCES departments(id)\n);' },
      { t: 'Try to add an employee to department 9, which does not exist. An error is the right result here.', sql: "INSERT INTO employees (full_name, department_id) VALUES ('Ben Cruz', 9);", fails: 1 },
      { t: 'See the table with its foreign key.', sql: 'SHOW CREATE TABLE employees;' }
    ],
    qs: [
      { t: 'mc', q: 'What does a foreign key do?', o: ['It makes sure that the number exists in the other table', 'It opens a locked table', 'It counts the rows', 'It translates the data'], a: 0, why: 'A foreign key points to a row in another table, and MySQL checks that the row exists.' },
      { t: 'mc', q: 'Which table must you create first?', code: 'FOREIGN KEY (author_id) REFERENCES authors(id)', o: ['authors', 'The table with author_id', 'The order does not matter', 'Neither of them'], a: 0, why: 'The table you point to must already exist.' },
      { t: 'fill', q: 'Fill the blank.', code: 'FOREIGN KEY (room_id) ___ rooms(id)', a: ['REFERENCES', 'references'], why: 'REFERENCES names the table and the column that the key points to.' },
      { t: 'mc', q: 'A department still has employees. What happens when you try to delete it, if you chose no other rule?', o: ['MySQL refuses', 'The employees are deleted too', 'The employees move to another department', 'The whole database is deleted'], a: 0, why: 'Without another rule, the foreign key protects the row that others point to.' },
      { t: 'mc', q: 'What is the job of a primary key?', o: ['To give every row its own value', 'To hide the table', 'To store a password', 'To sort by name'], a: 0, why: 'No two rows can have the same primary key, so it always finds exactly one row.' }
    ],
    task: { q: "Create a table named tasks with: id (a primary key that counts by itself), title (text, required), status (text, with the default value pending) and employee_id. The employee_id points to employees, and it may stay empty.", hint: 'For a column that may stay empty, leave out NOT NULL. You still need the FOREIGN KEY line.', sol: [{ sql: "CREATE TABLE tasks (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    title VARCHAR(100) NOT NULL,\n    status VARCHAR(20) NOT NULL DEFAULT 'pending',\n    employee_id INT,\n    FOREIGN KEY (employee_id) REFERENCES employees(id)\n);" }] }
  });
}

/* ---------- 4 ALTER AND DROP ---------- */
{
  const E = (c, rows) => [n('ze', 'employees', 33, 50, 'zone', 56, 86), ...c.map(([i, t, k], j) => n(i, t, 33, 30 + j * 17, k || '')), ...rows];
  const R = (c = '') => [n('zr', 'rooms', 82, 50, 'zone', 30, 86), n('r1', 'Lab 1', 82, 34, c), n('r2', 'Lab 2', 82, 51, c)];
  LESSONS.push({
    name: 'Alter and drop', title: 'DDL: change and remove tables', stage: 'DDL',
    intro: 'Plans change. ALTER changes a table that already exists, and its rows stay. DROP removes a table with everything in it, and there is no undo.',
    teach: { open: 'You rarely get a table perfect the first time. That is normal. Let us learn how to change one, and how to remove one safely.', ask: { 3: 'The next command is truncate table. Will the rows stay, or the table, or nothing at all?' }, close: 'Alter changes the structure and keeps the rows. Truncate empties a table. Drop removes it completely.' },
    code: 'ALTER TABLE employees ADD email VARCHAR(100);\nALTER TABLE employees MODIFY email VARCHAR(150);\nTRUNCATE TABLE rooms;\nDROP TABLE rooms;',
    steps: [
      s([], 'Two tables are ready. Each of them has some data.', [...E([['a', 'id'], ['b', 'full_name']], []), ...R()]),
      s(1, 'ADD puts a new column at the end. Rows that already exist get an empty value there.', [...E([['a', 'id'], ['b', 'full_name'], ['c', 'email (100)', 'hot']], []), ...R()]),
      s(2, 'MODIFY changes the type of a column. Now a longer address fits.', [...E([['a', 'id'], ['b', 'full_name'], ['c', 'email (150)', 'hot']], []), ...R()]),
      s(3, 'TRUNCATE removes every row at once. The empty table stays.', [...E([['a', 'id'], ['b', 'full_name'], ['c', 'email (150)']], []), n('zr', 'rooms', 82, 50, 'zone', 30, 86), n('r0', 'empty', 82, 42, 'bad')]),
      s(4, 'DROP removes the table itself. You cannot undo it.', [...E([['a', 'id'], ['b', 'full_name'], ['c', 'email (150)']], []), n('r0', 'no table', 82, 42, 'dim')], 'Query OK')
    ],
    notes: [
      ['Three ways to remove', 'DELETE is DML and removes the rows you choose. TRUNCATE empties the table. DROP removes the table too.', 'DELETE FROM rooms WHERE id = 2;\nTRUNCATE TABLE rooms;\nDROP TABLE rooms;'],
      ['You can rename a column', 'CHANGE takes the old name, the new name and the type.', 'ALTER TABLE rooms\n    CHANGE seats chairs INT;'],
      ['Make a backup first', 'Before you change a table with real data, save a copy. In phpMyAdmin you can use Export.', 'phpMyAdmin > Export']
    ],
    mistake: ['DROP DATABASE sql_practice;', 'This removes every table in the database at once. Read a DROP command twice before you press Enter.'],
    learn: [['MariaDB: ALTER TABLE', 'https://mariadb.com/kb/en/alter-table/'], ['MariaDB: DROP TABLE', 'https://mariadb.com/kb/en/drop-table/']],
    pc: [
      { t: 'Add an email column to employees.', sql: 'ALTER TABLE employees ADD email VARCHAR(100);' },
      { t: 'Make it longer.', sql: 'ALTER TABLE employees MODIFY email VARCHAR(150);' },
      { t: 'Check the result.', sql: 'DESCRIBE employees;' }
    ],
    qs: [
      { t: 'mc', q: 'Which command adds a column to a table that already exists?', o: ['ALTER TABLE', 'CREATE TABLE', 'INSERT INTO', 'UPDATE'], a: 0, why: 'ALTER TABLE changes the structure. INSERT and UPDATE work with rows.' },
      { t: 'mc', q: 'What is left after this command?', code: 'TRUNCATE TABLE visits;', o: ['An empty table', 'Nothing, the table is gone', 'Half of the rows', 'Only the newest row'], a: 0, why: 'TRUNCATE removes the rows and keeps the table.' },
      { t: 'mc', q: 'What is left after this command?', code: 'DROP TABLE visits;', o: ['Nothing, the table is gone', 'An empty table', 'The column names', 'The first row'], a: 0, why: 'DROP removes the table with all its rows.' },
      { t: 'fill', q: 'Fill the blank to add a column.', code: 'ALTER TABLE rooms ___ floor INT;', a: ['ADD', 'add', 'ADD COLUMN', 'add column'], why: 'ADD puts a new column in the table.' },
      { t: 'mc', q: 'CREATE, ALTER and DROP belong to which language?', o: ['DDL', 'DML', 'DCL', 'TCL'], a: 0, why: 'All three work on the structure, so they are DDL.' }
    ],
    task: { q: 'Add a column named due_date with the type DATE to the tasks table. Then remove the rooms table, because you do not need it any more.', hint: 'You need one ALTER TABLE command and one DROP TABLE command.', sol: [{ sql: 'ALTER TABLE tasks ADD due_date DATE;\nDROP TABLE rooms;' }] }
  });
}

/* ---------- 5 INSERT ---------- */
{
  const z = k => [...table('departments', 70, 54, [['r1', '1  IT        5000'], ['r2', '2  HR        3000'], ['r3', '3  Finance   4000']].slice(0, k).map((r, i) => [...r, i === k - 1 ? 'good' : '']))];
  LESSONS.push({
    name: 'Insert', title: 'DML: add rows', stage: 'DML',
    intro: 'The structure is ready, so now DML takes over. INSERT adds rows. You name the columns, and then you give the values in the same order.',
    teach: { open: 'The boxes are drawn. Now somebody can fill in the form. From here on we work with rows, and that is D M L.', ask: { 3: 'We gave a name and a budget, but no id. Where does the id come from?' }, close: 'Name the columns, then give the values in the same order. MySQL fills in the id.' },
    code: "INSERT INTO departments (name, budget)\nVALUES ('IT', 5000);\n\nINSERT INTO departments (name, budget) VALUES\n    ('HR', 3000),\n    ('Finance', 4000);",
    steps: [
      s([], 'The table exists, but it has no rows.', z(0)),
      s(1, 'First you name the table, and the columns you want to fill.', [...z(0), n('a', 'name', 20, 36, 'hot'), n('b', 'budget', 20, 58, 'hot')]),
      s(2, 'Then you give the values in the same order. Text needs quotes, numbers do not.', [...z(0), n('a', "'IT'", 20, 36, 'hot'), n('b', '5000', 20, 58, 'hot')]),
      s(2, 'MySQL adds the row, and gives it number 1 by itself.', [...z(1), n('a', "'IT'", 20, 36), n('b', '5000', 20, 58)], 'Query OK, 1 row affected', link(28, 36, 46, 31)),
      s([4, 5, 6], 'You can add several rows with one command. Put a comma between them.', [...z(3), n('a', "'HR'", 20, 36), n('b', "'Finance'", 20, 58)], 'Query OK, 2 rows affected')
    ],
    notes: [
      ['Always name the columns', 'It also works without the names, but then it breaks as soon as somebody adds a column.', "INSERT INTO rooms (name, seats)\nVALUES ('Lab 1', 30);"],
      ['Dates have one form', 'Write the year first, then the month, then the day, all inside quotes.', "'2027-03-15'"],
      ['NULL means no value', 'Write NULL without quotes. With quotes it would be a piece of text.', 'VALUES (\'Clean the lab\', NULL);']
    ],
    mistake: ["INSERT INTO departments (name, budget)\nVALUES (5000, 'IT');", 'The values are in the wrong order. MySQL tries to use the text IT as a budget and refuses, or stores something strange.'],
    learn: [['MariaDB: INSERT', 'https://mariadb.com/kb/en/insert/']],
    pc: [
      { t: 'Add three departments.', sql: "INSERT INTO departments (name, budget) VALUES\n    ('IT', 5000),\n    ('HR', 3000),\n    ('Finance', 4000);" },
      { t: 'Add four employees. The small SELECT finds the number of the department by its name.', sql: "INSERT INTO employees (full_name, department_id) VALUES\n    ('Ana Reyes', (SELECT id FROM departments WHERE name = 'IT')),\n    ('Marco Cruz', (SELECT id FROM departments WHERE name = 'IT')),\n    ('Liza Santos', (SELECT id FROM departments WHERE name = 'HR')),\n    ('Ben Flores', (SELECT id FROM departments WHERE name = 'HR'));" },
      { t: 'See your rows. Look at the id of each employee, because you need it for the challenge.', sql: 'SELECT * FROM departments;\nSELECT * FROM employees;' }
    ],
    qs: [
      { t: 'mc', q: 'Which value needs quotes?', o: ['Text, such as a name', 'A whole number', 'NULL', 'A number with decimals'], a: 0, why: 'Text and dates need quotes. Numbers and NULL do not.' },
      { t: 'mc', q: 'How many rows does this add?', code: "INSERT INTO pets (name) VALUES ('Milo'), ('Luna'), ('Max');", o: ['3', '1', '2', 'None'], a: 0, why: 'Each pair of brackets after VALUES is one row.' },
      { t: 'fill', q: 'Fill the blank.', code: "INSERT INTO rooms (name) ___ ('Lab 2');", a: ['VALUES', 'VALUE'], why: 'VALUES comes before the data.' },
      { t: 'mc', q: 'How do you write 5 March 2027 as a date?', o: ["'2027-03-05'", "'05-03-2027'", '2027/3/5 without quotes', "'March 5, 2027'"], a: 0, why: 'The year comes first, then the month and the day, inside quotes.' },
      { t: 'order', q: 'Put the lines in order.', lines: ['INSERT INTO pets (name, age)', "VALUES ('Milo', 3);"], why: 'First the table and the columns, then the values.' }
    ],
    task: { q: "Add at least four tasks. One of them has the status completed, and one has in_progress. At least two have an employee, and at least two have a due date. Leave the due date of one task that is not completed empty.", hint: 'Name these columns: title, status, employee_id, due_date. Write NULL where a value is empty.', sol: [{ sql: "INSERT INTO tasks (title, status, employee_id, due_date) VALUES\n    ('Update the lab inventory', 'in_progress', (SELECT id FROM employees WHERE full_name = 'Ana Reyes'), '2027-03-15'),\n    ('Check the printers', 'pending', (SELECT id FROM employees WHERE full_name = 'Marco Cruz'), '2027-03-20'),\n    ('Prepare the handbook', 'pending', (SELECT id FROM employees WHERE full_name = 'Liza Santos'), NULL),\n    ('Set up the new laptop', 'completed', NULL, '2027-02-10');" }] }
  });
}

/* ---------- 6 SELECT ---------- */
{
  const T = ['Inventory  pending', 'Printers   pending', 'Laptop     completed'];
  const a = (c = []) => table('tasks', 28, 50, T.map((t, i) => ['t' + i, t, c[i] || '']));
  const o = rows => table('result', 79, 36, rows.map((t, i) => ['o' + i, t, 'good']));
  LESSONS.push({
    name: 'Select', title: 'DML: ask questions', stage: 'DML',
    intro: 'SELECT is the command you will use most. It reads rows and never changes them. You choose the columns, the rows and the order.',
    teach: { open: 'A database full of data is useless if you cannot ask it anything. Select is how you ask.', ask: { 2: 'The where line asks for tasks that are not completed. Which of the three rows will stay?' }, close: 'Select chooses the columns. Where chooses the rows. Order by puts them in order.' },
    code: "SELECT title, due_date\nFROM tasks\nWHERE status <> 'completed'\nORDER BY due_date;",
    steps: [
      s([], 'Here are three tasks. Let us ask a question about them.', [...a(), ...o([])]),
      s(2, 'FROM says which table to read.', [...a(['hot', 'hot', 'hot']), ...o([])]),
      s(3, 'WHERE keeps only the rows that fit. These two signs together mean: not equal.', [...a(['good', 'good', 'dim']), ...o([])]),
      s(1, 'SELECT chooses the columns, so you see only what you need.', [...a(['good', 'good', 'dim']), ...o(['Inventory', 'Printers'])], '', link(54, 38, 63, 38)),
      s(4, 'ORDER BY sorts the result. The earliest date comes first. A task without a date comes before all others.', [...a(['', '', 'dim']), ...o(['03-15 Inventory', '03-20 Printers'])], 'title      due_date\nInventory  2027-03-15\nPrinters   2027-03-20')
    ],
    notes: [
      ['A star means every column', 'This is handy for a quick look. In a real program, name the columns you need.', 'SELECT * FROM tasks;'],
      ['Look for a part of a text', 'The percent sign stands for any text. This finds every title with the letters lab in it, so also label.', "WHERE title LIKE '%lab%'"],
      ['Save a question as a view', 'A view gives a name to a SELECT. Then you can use it like a table. Creating the view itself is DDL.', 'CREATE VIEW all_titles AS\nSELECT title FROM tasks;']
    ],
    mistake: ['SELECT * FROM tasks WHERE due_date = NULL;', 'This always gives no rows, because NULL is not equal to anything. Use IS NULL to find empty values.'],
    learn: [['MariaDB: SELECT', 'https://mariadb.com/kb/en/select/'], ['MariaDB: CREATE VIEW', 'https://mariadb.com/kb/en/create-view/']],
    pc: [
      { t: 'Ask for the tasks that are not completed.', sql: "SELECT title, status, due_date\nFROM tasks\nWHERE status <> 'completed'\nORDER BY due_date;" },
      { t: 'Find the tasks without a due date.', sql: 'SELECT title FROM tasks WHERE due_date IS NULL;' },
      { t: 'Show only the first two tasks.', sql: 'SELECT title FROM tasks ORDER BY title LIMIT 2;' },
      { t: 'Save a question as a view, and use it.', sql: 'CREATE VIEW all_titles AS SELECT title FROM tasks;\nSELECT * FROM all_titles;' }
    ],
    qs: [
      { t: 'mc', q: 'Which part chooses the rows?', o: ['WHERE', 'SELECT', 'ORDER BY', 'FROM'], a: 0, why: 'WHERE keeps only the rows that fit. SELECT chooses the columns.' },
      { t: 'order', q: 'Put the parts in the right order.', lines: ['SELECT name', 'FROM employees', 'WHERE department_id = 2', 'ORDER BY name;'], why: 'The order is always SELECT, FROM, WHERE and then ORDER BY.' },
      { t: 'mc', q: 'How do you find employees without an email address?', o: ['WHERE email IS NULL', 'WHERE email = NULL', "WHERE email = 'NULL'", 'WHERE NOT email'], a: 0, why: 'NULL is not equal to anything, so you need IS NULL.' },
      { t: 'fill', q: 'Fill the blank to show only the first five rows.', code: 'SELECT * FROM tasks ORDER BY id ___ 5;', a: ['LIMIT', 'limit'], why: 'LIMIT sets the highest number of rows in the result.' },
      { t: 'mc', q: 'What does SELECT change in the table?', o: ['Nothing, it only reads', 'The order of the rows', 'The column names', 'The primary key'], a: 0, why: 'SELECT makes a result for you to look at. The table stays the same.' }
    ],
    task: { q: 'Create a view named open_tasks. It shows the id, title, status and due_date of every task that is not completed.', hint: 'Start with CREATE VIEW open_tasks AS, and put a SELECT after it. To try again, first use DROP VIEW open_tasks.', sol: [{ sql: "CREATE VIEW open_tasks AS\nSELECT id, title, status, due_date\nFROM tasks\nWHERE status <> 'completed';" }] }
  });
}

/* ---------- 7 JOIN AND GROUP ---------- */
{
  const E = (c = []) => table('employees', 20, 34, [['e1', 'Ana   1', c[0]], ['e2', 'Marco 1', c[1]], ['e3', 'Liza  2', c[2]]]);
  const D = (c = []) => table('departments', 56, 32, [['d1', '1 IT', c[0]], ['d2', '2 HR', c[1]], ['d3', '3 Finance', c[2]]]);
  const O = (rows, top) => table('result', 87, 22, rows.map((t, i) => ['o' + i, t, 'good']), top);
  LESSONS.push({
    name: 'Join and group', title: 'DML: combine and count', stage: 'DML',
    intro: 'The names of employees and departments are in two tables. JOIN puts matching rows together. GROUP BY makes groups, so you can count or add up each one.',
    teach: { open: 'We split our data into tables, and that was a good idea. But people want to see it together. Join brings it back together.', ask: { 3: 'Now we count the employees of each department. What number do you expect for IT?' }, close: 'Join matches the rows with a number. Group by makes groups. Count tells you how many are in each group.' },
    code: 'SELECT d.name, COUNT(e.id) AS total\nFROM departments d\nLEFT JOIN employees e ON e.department_id = d.id\nGROUP BY d.id, d.name;',
    steps: [
      s([], 'The employees table has only the number of the department, not its name.', [...E(), ...D(), ...O([])]),
      s(3, 'JOIN looks for rows that belong together. Ana has number 1, and number 1 is IT.', [...E(['hot']), ...D(['hot']), ...O([])], '', link(30, 30, 48, 30)),
      s(4, 'GROUP BY puts the rows of each department in one group.', [...E(['good', 'good', 'hot']), ...D(['good', 'hot']), ...O([])]),
      s(1, 'COUNT counts the employees in each group.', [...E(), ...D(), ...O(['IT  2', 'HR  1'])], 'IT  2\nHR  1'),
      s(3, 'Finance has no employees. LEFT JOIN keeps it anyway, with the count zero.', [...E(), ...D(['', '', 'hot']), ...O(['IT  2', 'HR  1', 'Fin 0'])], 'IT       2\nHR       1\nFinance  0')
    ],
    notes: [
      ['JOIN or LEFT JOIN', 'JOIN shows only rows with a match on both sides. LEFT JOIN keeps every row of the first table.', 'FROM departments d\nLEFT JOIN employees e ON ...'],
      ['Short names save typing', 'The letter after the table name is a nickname. You use it to say which table a column comes from.', 'FROM employees e\n-- now e.full_name'],
      ['More than counting', 'You can also use SUM, AVG, MIN and MAX.', 'SELECT SUM(budget) FROM departments;']
    ],
    mistake: ['SELECT full_name, name\nFROM employees, departments;', 'There is no rule that connects the tables, so every employee appears with every department. Use JOIN with an ON part.'],
    learn: [['MariaDB: Joining tables', 'https://mariadb.com/kb/en/joining-tables-with-join-clauses/'], ['MariaDB: GROUP BY', 'https://mariadb.com/kb/en/group-by/']],
    pc: [
      { t: 'Show every employee with the name of the department.', sql: 'SELECT e.full_name, d.name AS department\nFROM employees e\nJOIN departments d ON d.id = e.department_id\nORDER BY e.full_name;' },
      { t: 'Count the tasks of each status.', sql: 'SELECT status, COUNT(*) AS total\nFROM tasks\nGROUP BY status;' },
      { t: 'Show every task with its employee. A task without an employee is still in the list, because of LEFT JOIN.', sql: 'SELECT t.title, e.full_name\nFROM tasks t\nLEFT JOIN employees e ON e.id = t.employee_id;' }
    ],
    qs: [
      { t: 'mc', q: 'What does JOIN do?', o: ['It puts matching rows of two tables together', 'It adds a new row', 'It makes one table out of two forever', 'It deletes doubles'], a: 0, why: 'JOIN combines rows in the result. The tables themselves do not change.' },
      { t: 'mc', q: 'You want every department, also the ones without employees. What do you write after FROM departments d?', o: ['LEFT JOIN employees e ON ...', 'JOIN employees e ON ...', 'WHERE employees', 'GROUP BY employees'], a: 0, why: 'LEFT JOIN keeps every row of the first table, even without a match.' },
      { t: 'fill', q: 'Fill the blank to count the tasks of each employee.', code: 'SELECT employee_id, COUNT(*)\nFROM tasks\n___ employee_id;', a: ['GROUP BY', 'group by'], why: 'GROUP BY makes one group for each employee.' },
      { t: 'mc', q: 'Which one adds up all the budgets?', o: ['SUM(budget)', 'COUNT(budget)', 'MAX(budget)', 'ADD(budget)'], a: 0, why: 'SUM adds the values. COUNT only tells you how many there are.' },
      { t: 'mc', q: 'What does the ON part say?', code: 'JOIN rooms r ON r.id = b.room_id', o: ['Which rows belong together', 'Which columns to show', 'How to sort', 'Which user may read'], a: 0, why: 'ON gives the rule that connects the two tables.' }
    ],
    task: { q: 'Create a view named department_counts with two columns, department and employees. It shows how many employees each department has, also when the number is zero.', hint: 'Start from departments and use LEFT JOIN. Count e.id, not the star, so an empty department gives zero. Use AS to name the columns.', sol: [{ sql: 'CREATE VIEW department_counts AS\nSELECT d.name AS department, COUNT(e.id) AS employees\nFROM departments d\nLEFT JOIN employees e ON e.department_id = d.id\nGROUP BY d.id, d.name;' }] }
  });
}

/* ---------- 8 UPDATE AND DELETE ---------- */
{
  const t = rows => table('tasks', 62, 64, rows.map(([t, c], i) => ['t' + i, t, c])), A = '1  Inventory  pending', B = '2  Printers   pending', C = '3  Laptop     completed';
  LESSONS.push({
    name: 'Update and delete', title: 'DML: change and remove rows', stage: 'DML',
    intro: 'UPDATE changes values in rows that exist. DELETE removes rows. Both use WHERE to choose the rows, and forgetting it is the most famous mistake in SQL.',
    teach: { open: 'These two commands are powerful, and a little dangerous. I will show you a habit that keeps you safe.', ask: { 4: 'This command has no where line. Which rows will it change?' }, close: 'First select, then look, and only then update or delete with the same where line.' },
    code: "UPDATE tasks SET status = 'completed'\nWHERE id = 2;\n\nDELETE FROM tasks WHERE id = 3;\n\nUPDATE tasks SET status = 'pending';",
    steps: [
      s([], 'There are three tasks in the table.', t([[A, ''], [B, ''], [C, '']])),
      s([1, 2], 'WHERE chooses row 2, and SET gives it a new status. The other rows do not change.', [...t([[A, ''], ['2  Printers   completed', 'good'], [C, '']]), n('w', 'id = 2', 15, 46, 'hot')], 'Rows matched: 1  Changed: 1', link(21, 46, 31, 46)),
      s(4, 'DELETE removes the whole row number 3.', [...t([[A, ''], ['2  Printers   completed', ''], [C, 'bad']]), n('w', 'id = 3', 15, 62, 'hot')], 'Query OK, 1 row affected', link(21, 62, 31, 62)),
      s(4, 'Now two rows are left.', t([[A, ''], ['2  Printers   completed', '']])),
      s(6, 'Without WHERE, UPDATE changes every row. Sometimes you want that. Most of the time it is an accident.', [...t([['1  Inventory  pending', 'bad'], ['2  Printers   pending', 'bad']]), n('w', 'every row', 15, 38, 'bad')], 'Rows matched: 2')
    ],
    notes: [
      ['Select before you change', 'Run a SELECT with the same WHERE first. If it shows the right rows, change the first word of the command.', 'SELECT * FROM tasks WHERE id = 3;\nDELETE FROM tasks WHERE id = 3;'],
      ['Change several columns', 'Put a comma between them.', "UPDATE tasks\nSET status = 'pending', employee_id = NULL\nWHERE id = 1;"],
      ['Ask MySQL to protect you', 'With this setting, MySQL refuses an update or delete without a key in WHERE or a LIMIT. Turn it off again for the challenge, or close the window.', 'SET sql_safe_updates = 1;  -- on\nSET sql_safe_updates = 0;  -- off']
    ],
    mistake: ['DELETE FROM tasks;', 'There is no WHERE, so this removes every row in the table. MySQL does not ask if you are sure.'],
    learn: [['MariaDB: UPDATE', 'https://mariadb.com/kb/en/update/'], ['MariaDB: DELETE', 'https://mariadb.com/kb/en/delete/']],
    pc: [
      { t: 'Add a task that you can play with.', sql: "INSERT INTO tasks (title, due_date) VALUES ('Practice task', '2027-04-01');" },
      { t: 'Change it, and look at the result.', sql: "UPDATE tasks SET status = 'in_progress' WHERE title = 'Practice task';\nSELECT * FROM tasks WHERE title = 'Practice task';" },
      { t: 'Remove it again.', sql: "DELETE FROM tasks WHERE title = 'Practice task';" }
    ],
    qs: [
      { t: 'mc', q: 'How many rows does this remove from a table with 50 rows?', code: 'DELETE FROM visits;', o: ['All 50', '1', 'None', 'It asks you first'], a: 0, why: 'Without WHERE, every row is removed.' },
      { t: 'fill', q: 'Fill the blank.', code: "UPDATE employees ___ email = 'ana@example.com'\nWHERE id = 1;", a: ['SET', 'set'], why: 'SET gives a column its new value.' },
      { t: 'mc', q: 'What is a safe habit before you delete rows?', o: ['Run a SELECT with the same WHERE', 'Close the window', 'Use capital letters', 'Delete the table first'], a: 0, why: 'Then you see exactly which rows will be removed.' },
      { t: 'mc', q: 'What is the difference between DELETE and DROP?', o: ['DELETE removes rows, DROP removes the whole table', 'They are the same', 'DROP removes one row', 'DELETE removes a column'], a: 0, why: 'DELETE is DML and works with rows. DROP is DDL and works with the structure.' },
      { t: 'order', q: 'Put the lines in order to change one row.', lines: ['UPDATE rooms', 'SET seats = 40', 'WHERE id = 7;'], why: 'First the table, then the new value, and then which row.' }
    ],
    task: { q: 'Give every task without a due date the date 31 December 2027. Then remove every task that is completed. The other tasks stay.', hint: 'The first WHERE uses IS NULL. The second one uses the status.', sol: [{ sql: "UPDATE tasks SET due_date = '2027-12-31' WHERE due_date IS NULL;\nDELETE FROM tasks WHERE status = 'completed';" }] }
  });
}

/* ---------- 9 GRANT ---------- */
const AS = u => `C:\\xampp\\mysql\\bin\\mysql.exe -u ${u} -p sql_practice`;
{
  const z = [n('zu', 'User', 18, 50, 'zone', 30, 86), n('zg', 'Permissions', 50, 50, 'zone', 30, 86), n('zt', 'Tables', 83, 50, 'zone', 30, 86)], T = (a = '', b = '') => [n('t1', 'tasks', 83, 36, a), n('t2', 'employees', 83, 60, b)], u = n('u', 'helper', 18, 48, 'good');
  LESSONS.push({
    name: 'Grant', title: 'DCL: give permission', stage: 'DCL',
    intro: 'Until now you worked as root, the user who may do everything. A program or a coworker should never have that much power. DCL gives each user only the permissions they need.',
    teach: { open: 'You would not give every visitor the keys to the whole building. In a database it is the same. Let us make a user with only one key.', ask: { 4: 'The helper may only select from tasks. What happens when the helper tries to delete a task?' }, close: 'Create a user, grant only what is needed, and then test it as that user.' },
    code: "CREATE USER 'helper'@'localhost'\n    IDENTIFIED BY 'a-password';\n\nGRANT SELECT ON sql_practice.tasks\n    TO 'helper'@'localhost';\n\nSHOW GRANTS FOR 'helper'@'localhost';",
    steps: [
      s([1, 2], 'This makes a new user with a password. The word localhost means: only from this computer.', [...z, u, ...T()]),
      s([1, 2], 'A new user can log in, but may not touch any table yet.', [...z, u, n('g', 'nothing', 50, 48, 'dim'), ...T('dim', 'dim')]),
      s([4, 5], 'GRANT gives one permission: SELECT, and only on the tasks table.', [...z, u, n('g', 'SELECT', 50, 48, 'hot'), ...T('good', 'dim')], '', link(58, 46, 75, 38)),
      s([4, 5], 'Now the helper can read the tasks.', [...z, u, n('g', 'SELECT', 50, 48, 'good'), ...T('good', 'dim')], 'SELECT * FROM tasks;\n3 rows in set', link(58, 46, 75, 38)),
      s([4, 5], 'DELETE was never granted, so MySQL refuses it.', [...z, n('u', 'helper', 18, 48), n('g', 'DELETE', 50, 48, 'bad'), ...T('', 'dim')], 'ERROR 1142: DELETE command denied', link(58, 46, 75, 38, 'gap')),
      s(7, 'SHOW GRANTS lists everything that a user may do.', [...z, u, n('g', 'SELECT', 50, 48, 'hot'), ...T('good', 'dim')], 'GRANT SELECT ON sql_practice.tasks ...')
    ],
    notes: [
      ['You can choose the size', 'Give permission for one table, or for a whole database with a star.', 'ON sql_practice.tasks\nON sql_practice.*'],
      ['Several permissions at once', 'Put commas between them.', "GRANT SELECT, INSERT\nON sql_practice.tasks TO 'helper'@'localhost';"],
      ['Give as little as possible', 'If a password is stolen, the thief can do only what that user may do. This idea is called least privilege.', "-- too much for a helper\nGRANT ALL PRIVILEGES ON *.* ..."]
    ],
    mistake: ["GRANT ALL PRIVILEGES ON *.* TO 'helper'@'localhost';", 'This gives power over every database on the server, also the ones that have nothing to do with this work. Name the database and the permissions.'],
    learn: [['MariaDB: GRANT', 'https://mariadb.com/kb/en/grant/'], ['MariaDB: CREATE USER', 'https://mariadb.com/kb/en/create-user/']],
    pc: [
      { t: 'In the MySQL window, make the user. You can change the password, but do not use one of your real passwords.', sql: "CREATE USER 'helper'@'localhost' IDENTIFIED BY 'practice-only-1';" },
      { t: 'Let the helper read the tasks.', sql: "GRANT SELECT ON sql_practice.tasks TO 'helper'@'localhost';\nSHOW GRANTS FOR 'helper'@'localhost';" },
      { t: 'Open a second PowerShell window and log in as the helper. Type the password you gave the helper. Nothing shows while you type.', cmd: AS('helper') },
      { t: 'Both windows look the same, so ask who you are. This one should answer helper@localhost. Then read the tasks, which works.', sql: 'SELECT CURRENT_USER();\nSELECT * FROM tasks;', as: 'helper' },
      { t: 'Still in the helper window, try to delete a task. An error is the right result here.', sql: 'DELETE FROM tasks WHERE id = 0;', as: 'helper', fails: 1 }
    ],
    qs: [
      { t: 'mc', q: 'Which command gives a user permission?', o: ['GRANT', 'COMMIT', 'INSERT', 'ALTER'], a: 0, why: 'GRANT gives a permission. It belongs to DCL.' },
      { t: 'mc', q: 'What may this user do?', code: "GRANT SELECT, INSERT ON shop.orders TO 'clerk'@'localhost';", o: ['Read and add orders', 'Read and delete orders', 'Everything in shop', 'Only add orders'], a: 0, why: 'SELECT is reading, and INSERT is adding. Nothing else was granted.' },
      { t: 'fill', q: 'Fill the blank.', code: "GRANT SELECT ON shop.products ___ 'clerk'@'localhost';", a: ['TO', 'to'], why: 'You grant a permission TO a user.' },
      { t: 'mc', q: 'What does least privilege mean?', o: ['Give each user only what they need', 'Give new users everything', 'Use short passwords', 'Let only one user log in'], a: 0, why: 'With fewer permissions, a mistake or a stolen password does less harm.' },
      { t: 'mc', q: 'How do you see what a user may do?', o: ['SHOW GRANTS', 'SHOW TABLES', 'DESCRIBE', 'SELECT *'], a: 0, why: 'SHOW GRANTS FOR, with the name of the user, lists the permissions.' }
    ],
    task: { q: 'The helper should also be able to change tasks with UPDATE, and to read the employees table. Give these two permissions and nothing more.', hint: 'You need two GRANT commands, one for each table. Type them in the root window, not in the helper window.', sol: [{ sql: "GRANT UPDATE ON sql_practice.tasks TO 'helper'@'localhost';\nGRANT SELECT ON sql_practice.employees TO 'helper'@'localhost';" }] }
  });
}

/* ---------- 10 REVOKE ---------- */
{
  const g = (rows) => [n('zu', 'User', 20, 50, 'zone', 32, 86), n('zg', 'Permissions', 69, 50, 'zone', 58, 86), n('u', 'helper', 20, 48, 'good'), ...rows.map(([t, c], i) => n('g' + i, t, 69, 32 + i * 18, c))];
  LESSONS.push({
    name: 'Revoke', title: 'DCL: take permission away', stage: 'DCL',
    intro: 'People change jobs, and programs change too. REVOKE takes a permission back. The user stays, but can do less.',
    teach: { open: 'Giving keys is only half of the job. You also have to take them back when somebody no longer needs them.', ask: { 2: 'We take away update. Can the helper still read the tasks?' }, close: 'Grant goes to a user. Revoke comes from a user. Drop user removes the account completely.' },
    code: "REVOKE UPDATE ON sql_practice.tasks\n    FROM 'helper'@'localhost';\n\nSHOW GRANTS FOR 'helper'@'localhost';\n\nDROP USER 'helper'@'localhost';",
    steps: [
      s([], 'The helper has three permissions.', g([['SELECT on tasks', ''], ['UPDATE on tasks', ''], ['SELECT on employees', '']])),
      s([1, 2], 'REVOKE names the permission, the table and the user.', g([['SELECT on tasks', ''], ['UPDATE on tasks', 'hot'], ['SELECT on employees', '']])),
      s([1, 2], 'Only that one permission is gone. The helper can still read.', g([['SELECT on tasks', 'good'], ['UPDATE on tasks', 'dim'], ['SELECT on employees', 'good']]), 'UPDATE command denied'),
      s(4, 'Check your work. SHOW GRANTS should not list UPDATE any more.', g([['SELECT on tasks', 'hot'], ['SELECT on employees', 'hot']]), 'GRANT SELECT ON tasks ...\nGRANT SELECT ON employees ...'),
      s(6, 'DROP USER removes the user with all permissions. We keep the helper for now.', [n('zu', 'User', 20, 50, 'zone', 32, 86), n('zg', 'Permissions', 69, 50, 'zone', 58, 86), n('u', 'helper', 20, 48, 'bad')])
    ],
    notes: [
      ['TO and FROM', 'You grant TO a user, and you revoke FROM a user.', "GRANT ... TO 'helper'@'localhost';\nREVOKE ... FROM 'helper'@'localhost';"],
      ['Take back what you gave', 'If you gave a permission for a whole database, you must revoke it for the whole database too, not for one table.', 'GRANT SELECT ON sql_practice.*\nREVOKE SELECT ON sql_practice.*'],
      ['A view can hide data', 'Give permission on a view, and the user sees only what the view shows, not the tables behind it.', "GRANT SELECT\nON sql_practice.open_tasks TO ..."]
    ],
    mistake: ["REVOKE UPDATE ON sql_practice.tasks TO 'helper'@'localhost';", 'After REVOKE you need FROM, not TO. With TO, MySQL gives a syntax error and the permission stays.'],
    learn: [['MariaDB: REVOKE', 'https://mariadb.com/kb/en/revoke/'], ['MariaDB: DROP USER', 'https://mariadb.com/kb/en/drop-user/']],
    pc: [
      { t: 'In the root window, take UPDATE away from the helper.', sql: "REVOKE UPDATE ON sql_practice.tasks FROM 'helper'@'localhost';" },
      { t: 'In the helper window, try to change a task. If you closed that window, log in again as in the Grant lesson. An error is the right result here.', sql: "UPDATE tasks SET status = 'pending' WHERE id = 1;", as: 'helper', fails: 1 },
      { t: 'Reading still works.', sql: 'SELECT title FROM tasks;', as: 'helper' }
    ],
    qs: [
      { t: 'mc', q: 'Which command takes a permission away?', o: ['REVOKE', 'DELETE', 'ROLLBACK', 'DROP TABLE'], a: 0, why: 'REVOKE is the opposite of GRANT.' },
      { t: 'fill', q: 'Fill the blank.', code: "REVOKE INSERT ON shop.orders ___ 'clerk'@'localhost';", a: ['FROM', 'from'], why: 'You revoke a permission FROM a user.' },
      { t: 'mc', q: 'A user had SELECT and DELETE. You revoke DELETE. What is left?', o: ['SELECT', 'Nothing', 'DELETE', 'Both'], a: 0, why: 'REVOKE takes away only what you name.' },
      { t: 'mc', q: 'Somebody leaves the company. Which command removes the whole account?', o: ['DROP USER', 'REVOKE SELECT', 'DROP TABLE', 'DELETE USER'], a: 0, why: 'DROP USER removes the user and all the permissions.' },
      { t: 'mc', q: 'GRANT and REVOKE belong to which language?', o: ['DCL', 'DDL', 'DML', 'TCL'], a: 0, why: 'Both control what users may do, so they are Data Control Language.' }
    ],
    task: { q: "Make a second user, 'reporter'@'localhost', who may only read the view department_counts. This user may not read any table.", hint: 'You give permission on a view in the same way as on a table. Use a practice password again.', sol: [{ sql: "CREATE USER 'reporter'@'localhost' IDENTIFIED BY 'practice-only-2';\nGRANT SELECT ON sql_practice.department_counts TO 'reporter'@'localhost';" }] }
  });
}

/* ---------- 11 COMMIT AND ROLLBACK ---------- */
{
  const d = (a, b, ca = '', cb = '', x = '') => [n('zs', 'Saved', 25, 50, 'zone', 42, 86), n('zw', 'Your window', 75, 50, 'zone', 42, 86), n('s1', 'IT  5000', 25, 36), n('s2', 'HR  3000', 25, 56), n('w1', `IT  ${a}`, 75, 36, ca), n('w2', `HR  ${b}`, 75, 56, cb)];
  LESSONS.push({
    name: 'Commit and rollback', title: 'TCL: save or undo', stage: 'TCL',
    intro: 'Some changes belong together. When you move money, one side goes down and the other goes up. If only one of them happens, the data is wrong. A transaction makes sure that you get both or none.',
    teach: { open: 'Imagine the power goes out in the middle of a payment. The money left one account, but never arrived. Transactions exist to prevent exactly that.', ask: { 3: 'Both updates are done, but nothing is saved yet. What would happen if the computer stopped now?' }, close: 'Start transaction opens it. Commit saves everything. Rollback undoes everything.' },
    code: "START TRANSACTION;\nUPDATE departments SET budget = budget - 1000\n    WHERE name = 'IT';\nUPDATE departments SET budget = budget + 1000\n    WHERE name = 'HR';\nCOMMIT;   -- or ROLLBACK;",
    steps: [
      s(1, 'The transaction starts. From now on, your changes are not final.', d(5000, 3000)),
      s([2, 3], 'IT gives 1000. You see 4000, but other users still see 5000.', d(4000, 3000, 'hot')),
      s([4, 5], 'HR receives 1000. Now the two changes belong together.', d(4000, 4000, '', 'hot')),
      s(6, 'ROLLBACK would undo both. The budgets go back to the saved values.', d(5000, 3000, 'bad', 'bad'), 'ROLLBACK;'),
      s(6, 'COMMIT saves both at the same moment. Now everybody sees the new budgets.', [n('zs', 'Saved', 25, 50, 'zone', 42, 86), n('zw', 'Your window', 75, 50, 'zone', 42, 86), n('s1', 'IT  4000', 25, 36, 'good'), n('s2', 'HR  4000', 25, 56, 'good'), n('w1', 'IT  4000', 75, 36), n('w2', 'HR  4000', 75, 56)], 'COMMIT;', link(62, 46, 38, 46))
    ],
    notes: [
      ['Without a transaction', 'MySQL normally saves every command at once. This is called autocommit. After that, ROLLBACK cannot help you.', "UPDATE ...;   -- saved at once\nROLLBACK;     -- too late"],
      ['Use one window', 'A transaction belongs to one connection. Keep the same MySQL window open from the start to the commit. The SQL tab in phpMyAdmin opens a new connection each time.', 'START TRANSACTION;\n...\nCOMMIT;'],
      ['Closing means undo', 'If you close the window before COMMIT, MySQL undoes the changes of that transaction.', 'exit   -- without COMMIT']
    ],
    mistake: ["START TRANSACTION;\nUPDATE departments SET budget = 0;\n-- lunch break", 'An open transaction can block other people who want to change the same rows. Finish it quickly with COMMIT or ROLLBACK.'],
    learn: [['MariaDB: Transactions', 'https://mariadb.com/kb/en/transactions/'], ['MariaDB: START TRANSACTION', 'https://mariadb.com/kb/en/start-transaction/']],
    pc: [
      { t: 'In the root window, start a transaction and make a big mistake on purpose.', sql: 'START TRANSACTION;\nUPDATE departments SET budget = 0;\nSELECT name, budget FROM departments;' },
      { t: 'Undo it. Your budgets are back.', sql: 'ROLLBACK;\nSELECT name, budget FROM departments;' },
      { t: 'Now move 1000 from IT to HR, and save it.', sql: "START TRANSACTION;\nUPDATE departments SET budget = budget - 1000 WHERE name = 'IT';\nUPDATE departments SET budget = budget + 1000 WHERE name = 'HR';\nCOMMIT;\nSELECT name, budget FROM departments;" }
    ],
    qs: [
      { t: 'mc', q: 'Which command saves a transaction?', o: ['COMMIT', 'ROLLBACK', 'GRANT', 'SAVE'], a: 0, why: 'COMMIT makes all changes of the transaction final.' },
      { t: 'out', q: 'The budget of IT is 500. Which number does the last line show?', code: "START TRANSACTION;\nUPDATE departments SET budget = 900 WHERE name = 'IT';\nROLLBACK;\nSELECT budget FROM departments WHERE name = 'IT';", a: '500', alt: ['500.00'], why: 'ROLLBACK undoes the update, so the old value is back.' },
      { t: 'fill', q: 'Fill the blank to undo the changes.', code: 'START TRANSACTION;\nDELETE FROM tasks;\n___;', a: ['ROLLBACK', 'rollback'], why: 'ROLLBACK brings back the rows, because nothing was saved yet.' },
      { t: 'mc', q: 'Why should moving money be one transaction?', o: ['So both changes happen, or none of them', 'So it runs faster', 'So it needs no password', 'So the table is smaller'], a: 0, why: 'If one half fails, the other half is undone too, and the total stays right.' },
      { t: 'order', q: 'Put the steps in order.', lines: ['START TRANSACTION;', "UPDATE departments SET budget = 100 WHERE name = 'IT';", 'COMMIT;'], why: 'Open the transaction, make the change, and then save it.' }
    ],
    task: { q: 'Move 500 from Finance to HR in one transaction, and save it. At the end IT has 4000, HR has 4500 and Finance has 3500. The check can see only the result, so be honest about the transaction.', hint: 'Copy the last step and change the names and the amount. If a number went wrong, correct it with UPDATE and try again.', sol: [{ sql: "START TRANSACTION;\nUPDATE departments SET budget = budget - 500 WHERE name = 'Finance';\nUPDATE departments SET budget = budget + 500 WHERE name = 'HR';\nCOMMIT;" }] }
  });
}

/* ---------- 12 SAVEPOINT ---------- */
{
  const z = [n('zt', 'Transaction', 50, 50, 'zone', 90, 86)], r = L => [...z, ...L.map(([id, t, y, c]) => n(id, t, 50, y, c || ''))];
  LESSONS.push({
    name: 'Savepoint', title: 'TCL: go back a little', stage: 'TCL',
    intro: 'ROLLBACK undoes the whole transaction. Sometimes you only want to undo the last part. A SAVEPOINT is a marker that you can return to.',
    teach: { open: 'In many games you can save your progress, and go back to that point if something goes wrong. A savepoint does the same inside a transaction.', ask: { 3: 'We go back to the marker. Which of the two departments will be left?' }, close: 'Savepoint sets a marker. Rollback to goes back to it. And in the end you still need commit.' },
    code: "START TRANSACTION;\nINSERT INTO departments (name) VALUES ('Legal');\nSAVEPOINT after_legal;\nINSERT INTO departments (name) VALUES ('Lgal');\nROLLBACK TO SAVEPOINT after_legal;\nCOMMIT;",
    steps: [
      s([1, 2], 'The transaction starts, and the first department is added.', r([['a', 'Legal', 32, 'good']])),
      s(3, 'SAVEPOINT sets a marker with a name.', r([['a', 'Legal', 32], ['m', 'after_legal', 50, 'hot']])),
      s(4, 'The next row has a typing mistake.', r([['a', 'Legal', 32], ['m', 'after_legal', 50], ['b', 'Lgal', 68, 'bad']])),
      s(5, 'ROLLBACK TO goes back to the marker. Only what came after it is undone.', r([['a', 'Legal', 32, 'good'], ['m', 'after_legal', 50, 'hot'], ['b', 'Lgal', 68, 'dim']])),
      s(6, 'The transaction is still open, so COMMIT saves what is left.', r([['a', 'Legal', 32, 'good']]), 'COMMIT;')
    ],
    notes: [
      ['A marker is not a save', 'The savepoint exists only inside the transaction. If you never commit, nothing is saved.', 'SAVEPOINT step_one;\n-- still not saved'],
      ['DDL ends your transaction', 'Commands such as CREATE, ALTER and DROP TABLE commit by themselves in MySQL. Do not put them in the middle of a transaction.', 'START TRANSACTION;\nDELETE ...;\nDROP TABLE x;  -- saves the DELETE too'],
      ['Numbers may be skipped', 'After a rollback, the next id can jump over a number. That is normal and not a problem.', '1, 2, 3, 5']
    ],
    mistake: ['ROLLBACK;\n-- instead of ROLLBACK TO SAVEPOINT after_legal;', 'Without the name of the savepoint, the whole transaction is undone, and the good row is gone too.'],
    learn: [['MariaDB: SAVEPOINT', 'https://mariadb.com/kb/en/savepoint/']],
    pc: [
      { t: 'Start a transaction, add a department and set a marker.', sql: "START TRANSACTION;\nINSERT INTO departments (name, budget) VALUES ('Legal', 2000);\nSAVEPOINT after_legal;" },
      { t: 'Make a mistake, and look at it.', sql: "INSERT INTO departments (name, budget) VALUES ('Lgal', 2000);\nSELECT name FROM departments;" },
      { t: 'Go back to the marker, and save the rest.', sql: 'ROLLBACK TO SAVEPOINT after_legal;\nCOMMIT;\nSELECT name FROM departments;' }
    ],
    qs: [
      { t: 'mc', q: 'What does a savepoint do?', o: ['It marks a place that you can go back to', 'It saves everything forever', 'It makes a backup file', 'It locks the table'], a: 0, why: 'It is a marker inside the transaction. Only COMMIT saves for good.' },
      { t: 'mc', q: 'Which rows are saved?', code: "START TRANSACTION;\nINSERT INTO pets (name) VALUES ('Milo');\nSAVEPOINT a;\nINSERT INTO pets (name) VALUES ('Luna');\nROLLBACK TO SAVEPOINT a;\nCOMMIT;", o: ['Only Milo', 'Only Luna', 'Milo and Luna', 'None'], a: 0, why: 'Luna came after the marker, so that row is undone. COMMIT saves Milo.' },
      { t: 'fill', q: 'Fill the blank to set a marker.', code: '___ before_delete;', a: ['SAVEPOINT', 'savepoint'], why: 'SAVEPOINT and a name set the marker.' },
      { t: 'mc', q: 'You run DROP TABLE in the middle of a transaction in MySQL. What happens to the changes before it?', o: ['They are saved', 'They are undone', 'They wait for COMMIT', 'They move to another table'], a: 0, why: 'DROP TABLE is DDL, and in MySQL DDL commits the open transaction by itself.' },
      { t: 'mc', q: 'COMMIT, ROLLBACK and SAVEPOINT belong to which language?', o: ['TCL', 'DCL', 'DML', 'DDL'], a: 0, why: 'They control transactions, so they are Transaction Control Language.' }
    ],
    task: { q: 'In one transaction, add the employee Mia Ramos to the Legal department and set a savepoint. Then add Leo Garcia to the same department. Undo only Leo, and save the rest. The check can see only the result, so be honest about the savepoint.', hint: "Find the number of Legal with (SELECT id FROM departments WHERE name = 'Legal'), as you did in the Insert lesson.", sol: [{ sql: "START TRANSACTION;\nINSERT INTO employees (full_name, department_id)\n    VALUES ('Mia Ramos', (SELECT id FROM departments WHERE name = 'Legal'));\nSAVEPOINT after_mia;\nINSERT INTO employees (full_name, department_id)\n    VALUES ('Leo Garcia', (SELECT id FROM departments WHERE name = 'Legal'));\nROLLBACK TO SAVEPOINT after_mia;\nCOMMIT;" }] }
  });
}

const FINAL = {
  name: 'Final test', title: 'Final test', stage: 'Finish',
  intro: 'You used all four languages: DDL to build, DML to work with data, DCL to control access, and TCL to save or undo. Ten questions, and then one challenge that uses all four.',
  teach: { open: 'This is the last part. Take your time. You have already done every command in this test at least once.', ask: {}, close: 'Four languages, one database. You can now build it, fill it, protect it, and keep it correct.' },
  task: { q: 'Use all four languages. Work in the root window, and make sure the prompt says sql_practice. First, create a table named equipment with an id (a primary key that counts by itself), a name (required) and a department_id that points to departments. Second, add at least three pieces of equipment in one transaction and commit it. Third, let the helper read this table, but not change it.', hint: 'DDL first, because it ends an open transaction. Then START TRANSACTION, INSERT and COMMIT. GRANT comes last.', sol: [
    { sql: "CREATE TABLE equipment (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    department_id INT,\n    FOREIGN KEY (department_id) REFERENCES departments(id)\n);\n\nSTART TRANSACTION;\nINSERT INTO equipment (name, department_id) VALUES\n    ('Projector', (SELECT id FROM departments WHERE name = 'IT')),\n    ('Printer', (SELECT id FROM departments WHERE name = 'HR')),\n    ('Scanner', (SELECT id FROM departments WHERE name = 'Finance'));\nCOMMIT;\n\nGRANT SELECT ON sql_practice.equipment TO 'helper'@'localhost';" }] }
};

// From lesson 2 on, every list starts in the right window and the right database.
LESSONS.slice(1).forEach(l => l.pc.unshift({ t: 'Use the MySQL window where the prompt says [sql_practice]. Is it closed, or does it say something else? Close it, and open it again in PowerShell with this command.', cmd: MYSQL + ' sql_practice' }));
return { LESSONS, FINAL };
})();
