<?php
// Checks the learner's practice database. It only reads, and only answers the tutorial page on this computer.
// check.php            -> tells the page that checking works
// check.php?lesson=4   -> checks the challenge of database lesson 4 (13 is the final test)
declare(strict_types=1);

header('Content-Type: application/json');
header('Cache-Control: no-store');

function answer(array $a): never { echo json_encode($a, JSON_INVALID_UTF8_SUBSTITUTE); exit; }
class NotYet extends Exception {}
function need(bool $ok, string $message): void { if (! $ok) throw new NotYet($message); }

$host = strtolower(parse_url('http://'.($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST) ?: '');
if (! in_array($host, ['127.0.0.1', 'localhost'], true) || ! in_array($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin', ['same-origin', 'none'], true)) {
    http_response_code(403);
    answer(['ok' => false, 'msg' => 'This check works only from the tutorial page.']);
}
if (! isset($_GET['lesson'])) answer(['ready' => PHP_VERSION_ID >= 80100]); // older versions cannot run the checks

const DB = 'sql_practice';
function rows(string $sql, array $p = []): array { global $db; $q = $db->prepare($sql); $q->execute($p); return $q->fetchAll(PDO::FETCH_ASSOC); }
function one(string $sql, array $p = []): mixed { $r = rows($sql, $p); return $r ? reset($r[0]) : null; }

/** The columns of a table or view, by name in small letters. */
function columns(string $table, string $type = 'BASE TABLE'): array
{
    $what = $type === 'VIEW' ? 'view' : 'table';
    $found = one('SELECT TABLE_TYPE FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?', [DB, $table]);
    need($found !== null, "There is no $what named $table in ".DB.' yet.');
    need($found === $type, "$table exists, but it is not a $what.");
    return array_change_key_case(array_column(rows('SELECT COLUMN_NAME AS n, DATA_TYPE AS t, IS_NULLABLE AS nullable, COLUMN_DEFAULT AS d, COLUMN_KEY AS k, EXTRA AS e, CHARACTER_MAXIMUM_LENGTH AS len FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?', [DB, $table]), null, 'n'));
}
function has(array $c, string $table, string ...$names): void { foreach ($names as $n) need(isset($c[$n]), "$table has no column named $n."); }
function counts_itself(array $c, string $table): void { has($c, $table, 'id'); need($c['id']['k'] === 'PRI' && str_contains($c['id']['e'], 'auto_increment'), "The id of $table should be a primary key that counts by itself: INT AUTO_INCREMENT PRIMARY KEY."); }
function required_text(array $c, string $table, string $n): void { has($c, $table, $n); need(in_array($c[$n]['t'], ['varchar', 'char', 'text', 'tinytext', 'mediumtext'], true), "The column $n of $table should be text, such as VARCHAR(100)."); need($c[$n]['nullable'] === 'NO', "The column $n of $table should be required. Add NOT NULL."); }
function points_to(string $table, string $col, string $parent): void { need((bool) one('SELECT 1 FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ? AND REFERENCED_TABLE_SCHEMA = ? AND REFERENCED_TABLE_NAME = ? AND REFERENCED_COLUMN_NAME = "id"', [DB, $table, $col, DB, $parent]), "$col in $table does not point to $parent yet. Add the FOREIGN KEY line."); }

/** What a user may do, such as ['sql_practice.tasks' => ['SELECT']]. */
function grants(string $user): array
{
    need((bool) one("SELECT 1 FROM mysql.user WHERE User = ? AND Host = 'localhost'", [$user]), "There is no user '$user'@'localhost' yet.");
    global $db; $all = [];
    foreach ($db->query("SHOW GRANTS FOR '$user'@'localhost'")->fetchAll(PDO::FETCH_COLUMN) as $line) {
        if (! preg_match('/^GRANT (.+?) ON (?:(?:TABLE|FUNCTION|PROCEDURE) )?(\S+) TO /', $line, $m)) { $all['another role or permission'] = [$line]; continue; }
        if ($m[1] !== 'USAGE') $all[strtolower(str_replace(['`', '\\'], '', $m[2]))] = array_map('trim', explode(',', strtoupper($m[1])));
        if (str_contains($line, 'WITH GRANT OPTION')) $all['the right to give permissions to others'] = ['GRANT OPTION'];
    }
    return $all;
}
/** The user must have exactly these permissions. $ignore: places that belong to a later lesson. */
function may_only(string $user, array $want, array $ignore = []): void
{
    $have = grants($user);
    foreach (['*.*' => 'every database', DB.'.*' => 'the whole database '.DB] as $k => $what) need(! isset($have[$k]), "The $user has permissions on $what. Take them away with REVOKE, and give permission on single tables.");
    foreach ($want as $t => $list) {
        $place = DB.'.'.$t; $got = $have[$place] ?? [];
        foreach ($list as $p) need(in_array($p, $got, true), "The $user has no $p permission on $t yet.");
        $more = array_diff($got, $list);
        need(! $more, "The $user has more than needed on $t: ".implode(', ', $more).'. Take it away with REVOKE.');
        unset($have[$place]);
    }
    foreach ($ignore as $t) unset($have[DB.'.'.$t]);
    need(! $have, "The $user also has permissions on: ".implode(', ', array_keys($have)).'. Take them away with REVOKE.');
}
function budgets(): array { return array_change_key_case(array_map('floatval', array_column(rows('SELECT name, budget FROM departments'), 'budget', 'name'))); }

$checks = [
    1 => fn () => 'Your practice database is ready.',
    2 => function () {
        $c = columns('rooms'); counts_itself($c, 'rooms'); required_text($c, 'rooms', 'name'); has($c, 'rooms', 'seats');
        need(in_array($c['seats']['t'], ['int', 'smallint', 'tinyint', 'mediumint', 'bigint'], true), 'The column seats should be a whole number, such as INT.');
        return 'Your rooms table is right.';
    },
    3 => function () {
        $c = columns('tasks'); counts_itself($c, 'tasks'); required_text($c, 'tasks', 'title'); has($c, 'tasks', 'status', 'employee_id');
        need(trim((string) $c['status']['d'], "'") === 'pending', "The status should have the default value pending. Add DEFAULT 'pending'.");
        need($c['employee_id']['nullable'] === 'YES', 'The employee_id should be allowed to stay empty. Remove NOT NULL.');
        points_to('tasks', 'employee_id', 'employees');
        return 'Your tasks table is connected to employees.';
    },
    4 => function () {
        $c = columns('tasks'); has($c, 'tasks', 'due_date'); need($c['due_date']['t'] === 'date', 'The column due_date should have the type DATE.');
        need(! one('SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME = "rooms"', [DB]), 'The rooms table is still there.');
        return 'You changed one table and removed the other.';
    },
    5 => function () {
        $t = rows('SELECT * FROM tasks');
        need(count($t) >= 4, 'You need at least four tasks. Now there are '.count($t).'.');
        $done = fn ($r) => strtolower((string) $r['status']) === 'completed';
        need((bool) array_filter($t, $done), 'No task has the status completed yet.');
        need((bool) array_filter($t, fn ($r) => strtolower((string) $r['status']) === 'in_progress'), 'No task has the status in_progress yet.');
        need(count(array_filter($t, fn ($r) => $r['employee_id'] !== null)) >= 2, 'At least two tasks need an employee.');
        need(count(array_filter($t, fn ($r) => $r['due_date'] !== null)) >= 2, 'At least two tasks need a due date.');
        need((bool) array_filter($t, fn ($r) => ! $done($r) && $r['due_date'] === null), 'One task that is not completed should have no due date. Use NULL.');
        need((bool) array_filter($t, fn ($r) => ! $done($r) && $r['due_date'] !== null), 'One task that is not completed should have a due date.');
        return 'Your tasks are in the table.';
    },
    6 => function () {
        $c = columns('open_tasks', 'VIEW'); has($c, 'open_tasks', 'id', 'title', 'status', 'due_date');
        need((bool) one("SELECT 1 FROM tasks WHERE status = 'completed'"), 'There is no completed task in the tasks table, so I cannot test your view. Add one first.');
        $want = array_column(rows("SELECT id FROM tasks WHERE status <> 'completed' ORDER BY id"), 'id'); $got = array_column(rows('SELECT id FROM open_tasks ORDER BY id'), 'id');
        need(! array_diff($got, $want), 'Your view also shows completed tasks.'); need($got == $want, 'Your view does not show every open task.');
        return 'Your view shows only the open tasks.';
    },
    7 => function () {
        $c = columns('department_counts', 'VIEW'); has($c, 'department_counts', 'department', 'employees');
        $get = fn ($sql) => array_map('intval', array_column(rows($sql), 'c', 'd'));
        $want = $get('SELECT d.name AS d, (SELECT COUNT(*) FROM employees e WHERE e.department_id = d.id) AS c FROM departments d'); $got = $get('SELECT department AS d, employees AS c FROM department_counts');
        need(in_array(0, $want, true), 'Every department has employees now, so I cannot test the zero. Add a department without employees.');
        foreach ($want as $d => $n) { need(isset($got[$d]), "Your view does not show the department $d. Use LEFT JOIN."); need($got[$d] === $n, "$d has $n employees, but your view shows {$got[$d]}."); }
        need(count($got) === count($want), 'Your view shows something that is not a department.');
        return 'Your view counts every department.';
    },
    8 => function () {
        $t = rows('SELECT status, due_date FROM tasks');
        need((bool) $t, 'The tasks table is empty. Only the completed tasks should go. Add your tasks again as in the Insert lesson.');
        need(! array_filter($t, fn ($r) => $r['due_date'] === null), 'Some tasks still have no due date.');
        need(in_array('2027-12-31', array_column($t, 'due_date'), true), 'No task has the date 2027-12-31.');
        need((bool) array_filter($t, fn ($r) => $r['due_date'] !== '2027-12-31'), 'Every task has the same date now. Did you forget WHERE? Give one task another date.');
        need(! array_filter($t, fn ($r) => strtolower((string) $r['status']) === 'completed'), 'There are still completed tasks.');
        return 'You changed and removed only the right rows.';
    },
    9 => function () { may_only('helper', ['tasks' => ['SELECT', 'UPDATE'], 'employees' => ['SELECT']]); return 'The helper has exactly the right permissions.'; },
    10 => function () {
        may_only('reporter', ['department_counts' => ['SELECT']]);
        may_only('helper', ['tasks' => ['SELECT'], 'employees' => ['SELECT']], ['equipment']);
        return 'The reporter can read the view and nothing else.';
    },
    11 => function () {
        $b = budgets();
        foreach (['it' => ['IT', 4000], 'hr' => ['HR', 4500], 'finance' => ['Finance', 3500]] as $k => [$n, $v]) {
            need(isset($b[$k]), "There is no department named $n."); need($b[$k] == $v, "The saved budget of $n is {$b[$k]}, not $v. Did you type COMMIT?");
        }
        return 'The money moved, and the total is still right.';
    },
    12 => function () {
        $b = budgets(); need(isset($b['legal']), 'There is no saved department named Legal. Did you type COMMIT?'); need(! isset($b['lgal']), 'The department with the typing mistake, Lgal, is still there.');
        $in = array_map('strtolower', array_column(rows("SELECT e.full_name FROM employees e JOIN departments d ON d.id = e.department_id WHERE d.name = 'Legal'"), 'full_name'));
        need(in_array('mia ramos', $in, true), 'Mia Ramos is not saved in the Legal department. Did you type COMMIT?');
        need(! one("SELECT 1 FROM employees WHERE full_name = 'Leo Garcia'"), 'Leo Garcia was saved too. Remove the row, and try again with ROLLBACK TO SAVEPOINT.');
        return 'Mia is saved, and Leo is not.';
    },
    13 => function () {
        $c = columns('equipment'); counts_itself($c, 'equipment'); required_text($c, 'equipment', 'name'); has($c, 'equipment', 'department_id'); points_to('equipment', 'department_id', 'departments');
        $n = (int) one('SELECT COUNT(*) FROM equipment'); need($n >= 3, "I see $n saved rows in equipment, and you need at least three. Did you type COMMIT?");
        $g = grants('helper')[DB.'.equipment'] ?? []; need(in_array('SELECT', $g, true), 'The helper cannot read equipment yet.'); need($g === ['SELECT'], 'The helper can do more than read equipment.');
        need(! array_diff_key(grants('helper'), array_flip(array_map(fn ($t) => DB.'.'.$t, ['tasks', 'employees', 'equipment', 'open_tasks', 'department_counts']))), 'The helper has a permission that reaches further than these tables. Look at SHOW GRANTS.');
        return 'You used all four database languages.';
    },
];

$n = (int) $_GET['lesson'];
if (! isset($checks[$n])) answer(['ok' => false, 'msg' => 'There is no such lesson.']);
try {
    try {
        $db = new PDO('mysql:host=127.0.0.1;port='.(getenv('COURSE_DB_PORT') ?: '3306').';charset=utf8mb4', 'root', getenv('COURSE_DB_PASSWORD') ?: '', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 5]);
    } catch (PDOException $e) {
        throw new NotYet($e->getCode() == 1045 ? 'MySQL refused the user root without a password. If your root has a password, set it in the Windows variable COURSE_DB_PASSWORD and open the course again.' : 'MySQL does not answer. Press Start next to MySQL in the XAMPP Control Panel.');
    }
    need((bool) one('SELECT 1 FROM information_schema.SCHEMATA WHERE SCHEMA_NAME = ?', [DB]), 'I cannot find the database '.DB.' yet.');
    $db->exec('USE '.DB);
    $db->exec('SET SESSION TRANSACTION READ ONLY');
    answer(['ok' => true, 'msg' => $checks[$n]()]);
} catch (NotYet $e) {
    answer(['ok' => false, 'msg' => $e->getMessage()]);
} catch (Throwable $e) {
    answer(['ok' => false, 'msg' => 'The check could not finish: '.$e->getMessage()]);
}
