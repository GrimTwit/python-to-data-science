// The page "All Python topics" (#/topics). It lists the topics in the Python menu of W3Schools (January 2027) and shows which lesson teaches each one.
// One topic per line: name | page on W3Schools | lesson number, or nothing when the course does not teach it. Only names and links: the texts stay on W3Schools.
var course_topics = (() => {
const SITE = 'https://www.w3schools.com/python/';
const GROUPS = [
['First steps', `Python home|default.asp
Introduction|python_intro.asp|1
Get started|python_getstarted.asp
Syntax|python_syntax.asp|4
Statements|python_statements.asp|1
Print text|python_output.asp|1
Print numbers|python_output_numbers.asp|1
Comments|python_comments.asp|1`],
['Variables and types', `Variables|python_variables.asp|2
Variable names|python_variables_names.asp
Assign multiple values|python_variables_multiple.asp|10
Output variables|python_variables_output.asp|2
Global variables|python_variables_global.asp|24
Variable exercises|python_variables_exercises.asp
Data types|python_datatypes.asp|2
Numbers|python_numbers.asp|2
Casting|python_casting.asp|2
None|python_none.asp|29
User input|python_user_input.asp|2`],
['Strings', `Strings|python_strings.asp|3
Slicing strings|python_strings_slicing.asp|3
Modify strings|python_strings_modify.asp|3
Concatenate strings|python_strings_concatenate.asp|3
Format strings|python_strings_format.asp|3
Escape characters|python_strings_escape.asp|12
String methods|python_strings_methods.asp|3
String exercises|python_strings_exercises.asp
String formatting|python_string_formatting.asp|3
Regular expressions (RegEx)|python_regex.asp|31`],
['Operators and decisions', `Booleans|python_booleans.asp|4
Operators|python_operators.asp|4
Arithmetic operators|python_operators_arithmetic.asp|1
Assignment operators|python_operators_assign.asp|5
Ternary operator|python_ternary_operator.asp|29
Comparison operators|python_operators_comparison.asp|4
Logical operators|python_operators_logical.asp|4
Identity operators|python_operators_identity.asp|29
Membership operators|python_operators_membership.asp|6
Bitwise operators|python_operators_bitwise.asp|29
Operator precedence|python_operators_precedence.asp|29
If|python_conditions.asp|4
Elif|python_if_elif.asp|4
Else|python_if_else.asp|4
Shorthand if|python_if_shorthand.asp|29
Logical operators in if|python_if_logical.asp|4
Nested if|python_if_nested_if.asp|29
Pass statement|python_if_pass.asp|29
Match|python_match.asp|4`],
['Loops', `While loops|python_while_loops.asp|5
For loops|python_for_loops.asp|5
Range|python_range.asp|5
Iterators|python_iterators.asp|33`],
['Lists', `Lists|python_lists.asp|6
Access list items|python_lists_access.asp|6
Change list items|python_lists_change.asp|30
Add list items|python_lists_add.asp|6
Remove list items|python_lists_remove.asp|6
Loop lists|python_lists_loop.asp|5
List comprehension|python_lists_comprehension.asp|6
Sort lists|python_lists_sort.asp|6
Copy lists|python_lists_copy.asp|6
Join lists|python_lists_join.asp|30
List methods|python_lists_methods.asp|6
List exercises|python_lists_exercises.asp
Arrays|python_arrays.asp|35`],
['Tuples', `Tuples|python_tuples.asp|10
Access tuples|python_tuples_access.asp|30
Update tuples|python_tuples_update.asp|10
Unpack tuples|python_tuples_unpack.asp|10
Loop tuples|python_tuples_loop.asp|30
Join tuples|python_tuples_join.asp|30
Tuple methods|python_tuples_methods.asp|30
Tuple exercises|python_tuples_exercises.asp`],
['Sets', `Sets|python_sets.asp|10
Access set items|python_sets_access.asp
Add set items|python_sets_add.asp|10
Remove set items|python_sets_remove.asp|30
Loop sets|python_sets_loop.asp|30
Join sets|python_sets_join.asp|10
Frozenset|python_frozenset.asp|30
Set methods|python_sets_methods.asp|30
Set exercises|python_sets_exercises.asp`],
['Dictionaries', `Dictionaries|python_dictionaries.asp|7
Access items|python_dictionaries_access.asp|7
Change items|python_dictionaries_change.asp|7
Add items|python_dictionaries_add.asp|7
Remove items|python_dictionaries_remove.asp|30
Loop dictionaries|python_dictionaries_loop.asp|7
Copy dictionaries|python_dictionaries_copy.asp|30
Nested dictionaries|python_dictionaries_nested.asp|30
Dictionary methods|python_dictionaries_methods.asp|7
Dictionary exercises|python_dictionaries_exercises.asp`],
['Functions', `Functions|python_functions.asp|8
Arguments|python_arguments.asp|8
*args and **kwargs|python_args_kwargs.asp|8
Scope|python_scope.asp|8
Decorators|python_decorators.asp|33
Lambda|python_lambda.asp|8
Recursion|python_recursion.asp|32
Generators|python_generators.asp|33`],
['Modules and errors', `Modules|python_modules.asp|11
Dates|python_datetime.asp|11
Math|python_math.asp|11
JSON|python_json.asp|12
PIP|python_pip.asp|11
Try and except|python_try_except.asp|9
Virtual environments|python_virtualenv.asp|11`],
['Classes and objects', `Object-oriented programming|python_oop.asp|13
Classes and objects|python_classes.asp|13
The __init__ method|python_class_init.asp|13
The self parameter|python_class_self.asp|13
Class properties|python_class_properties.asp|13
Class methods|python_class_methods.asp|13
Magic methods|python_magic_methods.asp|13
__str__|python_magic_str.asp|13
__repr__|python_magic_repr.asp|34
__eq__|python_magic_eq.asp|34
__add__|python_magic_add.asp|34
__len__|python_magic_len.asp|34
__lt__|python_magic_lt.asp|34
__contains__|python_magic_contains.asp|34
__call__|python_magic_call.asp|34
Inheritance|python_inheritance.asp|13
Polymorphism|python_polymorphism.asp|34
Encapsulation|python_encapsulation.asp|34
Inner classes|python_class_inner.asp`],
['Files', `File handling|python_file_handling.asp|12
Read files|python_file_open.asp|12
Write and create files|python_file_write.asp|12
Delete files|python_file_remove.asp|12`],
['Databases with SQLite', `SQLite introduction|python_sqlite.asp|19
Create a table|python_sqlite_create_table.asp|19
Insert|python_sqlite_insert.asp|19
Select|python_sqlite_select.asp|19
Where|python_sqlite_where.asp|19
Order by|python_sqlite_orderby.asp|19
Update|python_sqlite_update.asp|19
Delete|python_sqlite_delete.asp|19
Save to a file|python_sqlite_file.asp|19
SQLite project|python_sqlite_project.asp
SQLite tutorial|/sqlite/default.asp`],
['Data science libraries', `NumPy tutorial|numpy/default.asp|14
Pandas tutorial|pandas/default.asp|15
SciPy tutorial|scipy/index.php`],
['Charts with Matplotlib', `Introduction|matplotlib_intro.asp|20
Get started|matplotlib_getting_started.asp
Pyplot|matplotlib_pyplot.asp|20
Plotting lines|matplotlib_plotting.asp|38
Markers|matplotlib_markers.asp|38
Line styles|matplotlib_line.asp|38
Labels|matplotlib_labels.asp|20
Grid|matplotlib_grid.asp|38
Subplot|matplotlib_subplot.asp|38
Scatter|matplotlib_scatter.asp|38
Bars|matplotlib_bars.asp|20
Histograms|matplotlib_histograms.asp|38
Pie charts|matplotlib_pie_charts.asp|38`],
['Machine learning', `Getting started|python_ml_getting_started.asp|21
Mean, median and mode|python_ml_mean_median_mode.asp|20
Standard deviation|python_ml_standard_deviation.asp|20
Percentile|python_ml_percentile.asp|39
Data distribution|python_ml_data_distribution.asp
Normal data distribution|python_ml_normal_data_distribution.asp|39
Scatter plot|python_ml_scatterplot.asp|38
Linear regression|python_ml_linear_regression.asp|21
Polynomial regression|python_ml_polynomial_regression.asp|41
Multiple regression|python_ml_multiple_regression.asp|41
Scale|python_ml_scale.asp|39
Train and test|python_ml_train_test.asp|21
Decision tree|python_ml_decision_tree.asp|21
Confusion matrix|python_ml_confusion_matrix.asp|40
Hierarchical clustering|python_ml_hierarchial_clustering.asp|41
Logistic regression|python_ml_logistic_regression.asp|40
Grid search|python_ml_grid_search.asp|40
Categorical data|python_ml_preprocessing.asp|40
K-means|python_ml_k-means.asp|41
Bootstrap aggregation|python_ml_bagging.asp|41
Cross validation|python_ml_cross_validation.asp|40
AUC and ROC curve|python_ml_auc_roc.asp
K-nearest neighbors|python_ml_knn.asp|40`],
['Desktop windows with Tkinter', `Introduction|python_tkinter.asp|24
Label|python_tkinter_label.asp|24
Button|python_tkinter_button.asp|24
Entry|python_tkinter_entry.asp|24
Layout|python_tkinter_layout.asp
Events|python_tkinter_events.asp
Check and radio buttons|python_tkinter_checkbutton.asp
Message box|python_tkinter_messagebox.asp
Listbox|python_tkinter_listbox.asp|24
Text|python_tkinter_text.asp
Canvas|python_tkinter_canvas.asp
ttk|python_tkinter_ttk.asp
Menu|python_tkinter_menu.asp
Timers|python_tkinter_after.asp
Tkinter project|python_tkinter_project.asp
To-do list|python_tkinter_todo.asp`],
['Websites and browser testing', `Django tutorial|/django/index.php
Playwright tutorial|/playwright/playwright_python_get_started.php`],
['Drawing with Turtle', `Introduction|python_turtle.asp|28
Move and turn|python_turtle_move.asp|28
Pen|python_turtle_pen.asp|28
Position|python_turtle_position.asp|28
Colors|python_turtle_colors.asp|28
Shapes|python_turtle_shapes.asp|28
Fill|python_turtle_fill.asp|28
Text|python_turtle_text.asp|28
Events|python_turtle_events.asp|28
Animation|python_turtle_animation.asp|28
Turtle projects|python_turtle_projects.asp`],
['Data structures and algorithms', `Introduction|python_dsa.asp|35
Lists and arrays|python_dsa_lists.asp|35
Stacks|python_dsa_stacks.asp|35
Queues|python_dsa_queues.asp|35
Linked lists|python_dsa_linkedlists.asp|35
Hash tables|python_dsa_hashtables.asp|35
Trees|python_dsa_trees.asp|37
Binary trees|python_dsa_binarytrees.asp|37
Binary search trees|python_dsa_binarysearchtrees.asp|37
AVL trees|python_dsa_avltrees.asp
Graphs|python_dsa_graphs.asp|37
Linear search|python_dsa_linearsearch.asp|36
Binary search|python_dsa_binarysearch.asp|36
Bubble sort|python_dsa_bubblesort.asp|36
Selection sort|python_dsa_selectionsort.asp|36
Insertion sort|python_dsa_insertionsort.asp|36
Quick sort|python_dsa_quicksort.asp|36
Counting sort|python_dsa_countingsort.asp
Radix sort|python_dsa_radixsort.asp
Merge sort|python_dsa_mergesort.asp|36`],
['MySQL', `Get started|python_mysql_getstarted.asp
Create a database|python_mysql_create_db.asp
Create a table|python_mysql_create_table.asp
Insert|python_mysql_insert.asp
Select|python_mysql_select.asp
Where|python_mysql_where.asp
Order by|python_mysql_orderby.asp
Delete|python_mysql_delete.asp
Drop a table|python_mysql_drop_table.asp
Update|python_mysql_update.asp
Limit|python_mysql_limit.asp
Join|python_mysql_join.asp`],
['MongoDB', `Get started|python_mongodb_getstarted.asp
Create a database|python_mongodb_create_db.asp
Create a collection|python_mongodb_create_collection.asp
Insert|python_mongodb_insert.asp
Find|python_mongodb_find.asp
Query|python_mongodb_query.asp
Sort|python_mongodb_sort.asp
Delete|python_mongodb_delete.asp
Drop a collection|python_mongodb_drop_collection.asp
Update|python_mongodb_update.asp
Limit|python_mongodb_limit.asp`],
['Examples and practice', `Remove list duplicates|python_howto_remove_duplicates.asp|10
Reverse a string|python_howto_reverse_string.asp
Add two numbers|python_howto_add_two_numbers.asp
Examples|python_examples.asp
Videos|python_videos.asp
Compiler|python_compiler.asp
Exercises|python_exercises.asp
Quiz|python_quiz.asp
Challenges|python_challenges.asp
Practice problems|python_practice.php
Server|python_server.asp
Syllabus|python_syllabus.asp
Study plan|python_study_plan.asp
Interview questions|python_interview_questions.asp
Training|python_training.asp
Certificate|python_exam.asp`],
['Lists to look things up', `Built-in functions|python_ref_functions.asp
String methods|python_ref_string.asp
List methods|python_ref_list.asp
Dictionary methods|python_ref_dictionary.asp
Tuple methods|python_ref_tuple.asp
Set methods|python_ref_set.asp
File methods|python_ref_file.asp
Keywords|python_ref_keywords.asp
Exceptions|python_ref_exceptions.asp
Glossary|python_ref_glossary.asp
Built-in modules|python_ref_modules.asp
Random module|module_random.asp
Requests module|module_requests.asp
Statistics module|module_statistics.asp
Math module|module_math.asp
cMath module|module_cmath.asp`]
].map(([name, text]) => ({ name, topics: text.split('\n').map(l => { const [t, page, k] = l.split('|'); return { t, url: new URL(page, SITE).href, lesson: +k || 0 } }) }));
const ALL = GROUPS.flatMap(g => g.topics), taught = ALL.filter(x => x.lesson).length;
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), $ = q => document.querySelector(q);

// names: lesson names in order.
function page(app, names) {
  const row = x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.t)}</a>${x.lesson ? `<a class="intag" href="#/${x.lesson}">${x.lesson > 27 ? 'Extra lesson' : 'Lesson ' + x.lesson}, ${esc(names[x.lesson - 1])}</a>` : ''}</li>`;
  app.innerHTML = `<header class="band top"><nav aria-label="Course"><a href="#/">Course map</a><span>All topics</span></nav><div><h1 tabindex="-1">All Python topics</h1><p>These are the ${ALL.length} topics in the Python menu of W3Schools. ${taught} of them are also taught in this course, often in a shorter form. Some are in the extra lessons.</p><p>Press a topic to read about it on W3Schools, in a new tab. Press a lesson to learn it here, with the teacher.</p></div></header>
  <section class="band"><label for="tfind" style="display:block;margin-bottom:6px">Find a topic</label><input id="tfind" type="search" autocomplete="off" spellcheck="false" placeholder="For example: sort" style="max-width:420px">
  <label class="tonly"><input type="checkbox" id="tonly"> Show only topics with a lesson</label><p id="tcount" role="status"></p>
  <div id="tgroups">${GROUPS.map(g => `<section class="tg"><h2>${esc(g.name)}</h2><ul>${g.topics.map(row).join('')}</ul></section>`).join('')}</div>
  <p class="cap">W3Schools is a separate website and needs internet. It is not connected to this course.</p><p style="margin-top:28px"><a class="btn main" href="#/">Course map</a></p></section>`;
  const find = () => {
    const words = $('#tfind').value.toLowerCase().split(/\s+/).filter(Boolean), only = $('#tonly').checked; let n = 0;
    document.querySelectorAll('.tg').forEach((s, i) => {
      let any = 0;
      [...s.querySelectorAll('li')].forEach((li, k) => { const x = GROUPS[i].topics[k], text = (GROUPS[i].name + ' ' + li.textContent).toLowerCase(), ok = (!only || x.lesson) && words.every(w => text.includes(w)); li.hidden = !ok; any += !!ok });
      s.hidden = !any; n += any;
    });
    $('#tcount').textContent = n ? `${n} of ${ALL.length} topics shown.` : 'No topic fits. Try another word.';
  };
  $('#tfind').oninput = $('#tonly').onchange = find; find();
}
const talk = () => [
  { text: `This page shows all the Python topics from the website W3Schools. There are ${ALL.length} of them, and ${taught} are also taught in this course.`, el: () => $('h1') },
  { text: 'Looking for something? Type a word in this box, and the list becomes shorter.', el: () => $('#tfind') },
  { text: 'You do not have to learn everything on this list. Follow the lessons first, and come back here when you need something special.', el: () => $('h1') }];
talk.label = 'Explain this page';
return { page, talk, GROUPS };
})();
