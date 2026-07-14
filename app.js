const unifiedChapters = [
  { id:'ch01', title:'环境与第一个程序', group:'基础', practice:'解释 #include <stdio.h>、main 和 return 0 分别做什么。', answer:'stdio.h 提供输入输出声明；main 是程序入口；return 0 表示正常结束。', review:['知道 C 程序从源文件到可执行文件经历预处理、编译、汇编和链接。','会编写并运行 Hello World。'] },
  { id:'ch02', title:'变量与数据类型', group:'基础', practice:'读入一个整数并输出它的两倍。', answer:'int n;\nscanf("%d", &n);\nprintf("%d\\n", n * 2);', review:['知道变量必须先声明。','能为 int、double、char 选择合适格式符。'] },
  { id:'ch03', title:'运算符与表达式', group:'基础', practice:'写出判断 n 是否等于 10 的条件。', answer:'n == 10', review:['区分 = 与 ==。','知道括号可明确运算顺序。'] },
  { id:'ch04', title:'控制流程', group:'基础', practice:'用 for 循环计算 1 到 n 的和。', answer:'int sum = 0;\nfor (int i = 1; i <= n; i++) sum += i;', review:['能选择 if、switch、for、while。','能检查循环边界。'] },
  { id:'ch05', title:'函数与作用域', group:'进阶', practice:'实现 int square(int n)。', answer:'int square(int n) {\n  return n * n;\n}', review:['能写出函数声明、定义和调用。','知道局部变量只在自己的作用域有效。'] },
  { id:'ch06', title:'数组与字符串', group:'进阶', practice:'实现不调用 strlen 的 my_strlen。', answer:'size_t my_strlen(const char *s) {\n  size_t n = 0;\n  while (s[n] != \'\\0\') n++;\n  return n;\n}', review:['知道数组下标从 0 开始。','知道字符串以 \\0 结束。'] },
  { id:'ch07', title:'指针深入', group:'进阶', practice:'实现 swap(int *a, int *b)。', answer:'void swap(int *a, int *b) {\n  int t = *a;\n  *a = *b;\n  *b = t;\n}', review:['能区分地址、指针和值。','不会解引用未初始化指针。'] },
  { id:'ch08', title:'结构体与联合体', group:'进阶', practice:'用结构体定义含 name 和 score 的 Student。', answer:'typedef struct {\n  char name[20];\n  int score;\n} Student;', review:['能使用 . 和 ->。','理解联合体成员共享内存。'] },
  { id:'ch09', title:'文件操作', group:'进阶', practice:'以只读方式安全打开 data.txt。', answer:'FILE *file = fopen("data.txt", "r");\nif (file == NULL) return 1;\n/* use file */\nfclose(file);', review:['检查 fopen 返回值。','让每次打开都有 fclose。'] },
  { id:'ch10', title:'内存管理与预处理器', group:'进阶', practice:'申请 n 个 int，并在使用后释放。', answer:'int *items = malloc(n * sizeof *items);\nif (items == NULL) return 1;\nfree(items);', review:['malloc 后先检查 NULL。','知道宏的文本替换和副作用。'] },
  { id:'ch11', title:'调试与最佳实践', group:'实战', practice:'写出开启常用警告的 gcc 命令。', answer:'gcc -Wall -Wextra main.c -o main', review:['不忽略编译器警告。','能用最小输入复现问题。'] },
  { id:'ch12', title:'综合项目实战', group:'实战', practice:'为学生成绩管理拆分 read_student、best_score、save_report 三个函数。', answer:'typedef struct { char name[20]; int score; } Student;\n/* 读取数组，遍历最高分，再写入文件 */', review:['能用结构体数组组织数据。','能把程序拆成小函数。'] }
];

const tenDayPlan = [
  { day:'第 1 天', ids:['ch01','ch02'] }, { day:'第 2 天', ids:['ch03'] }, { day:'第 3 天', ids:['ch04'] },
  { day:'第 4 天', ids:['ch05'] }, { day:'第 5 天', ids:['ch06'] }, { day:'第 6 天', ids:['ch07'] },
  { day:'第 7 天', ids:['ch08','ch09'] }, { day:'第 8 天', ids:['ch10'] }, { day:'第 9 天', ids:['ch11'] }, { day:'第 10 天', ids:['ch12'] }
];

const exerciseBank = {
  ch01:{ exercises:[
    { title:'打印信息', prompt:'编写程序，依次输出你的名字和一行 “I am learning C.”。', example:'输出示例：\nAlice\nI am learning C.', hint:'使用两个 printf 语句，每行结尾写 \\n。', answer:'#include <stdio.h>\nint main(void) {\n  printf("Alice\\n");\n  printf("I am learning C.\\n");\n  return 0;\n}' },
    { title:'两个数求和', prompt:'读入两个整数，输出它们的和。', example:'输入：3 8\n输出：11', hint:'用 scanf 读入 a 和 b，再输出 a + b。', answer:'#include <stdio.h>\nint main(void) {\n  int a, b;\n  scanf("%d%d", &a, &b);\n  printf("%d\\n", a + b);\n  return 0;\n}' },
    { title:'温度换算', prompt:'读入摄氏温度，输出华氏温度，保留一位小数。公式：F = C * 9 / 5 + 32。', example:'输入：0\n输出：32.0', hint:'至少有一个操作数写成 9.0，避免整数除法。', answer:'#include <stdio.h>\nint main(void) {\n  double c;\n  scanf("%lf", &c);\n  printf("%.1f\\n", c * 9.0 / 5 + 32);\n  return 0;\n}' }
  ]},
  ch02:{ exercises:[
    { title:'交换变量', prompt:'读入两个整数 a、b，交换后输出 b 和 a。', example:'输入：4 9\n输出：9 4', hint:'借助临时变量 temp。', answer:'int a, b, temp;\nscanf("%d%d", &a, &b);\ntemp = a; a = b; b = temp;\nprintf("%d %d\\n", a, b);' },
    { title:'字符编码', prompt:'读入一个小写字母，输出它的下一个字母；输入 z 时输出 a。', example:'输入：y\n输出：z', hint:'字符可以比较；z 需要单独处理。', answer:'char ch;\nscanf(" %c", &ch);\nprintf("%c\\n", ch == \'z\' ? \'a\' : ch + 1);' },
    { title:'平均分', prompt:'读入三门整数成绩，输出平均分，保留两位小数。', example:'输入：80 90 100\n输出：90.00', hint:'总和除以 3.0。', answer:'int a, b, c;\nscanf("%d%d%d", &a, &b, &c);\nprintf("%.2f\\n", (a + b + c) / 3.0);' }
  ]},
  ch03:{ exercises:[
    { title:'奇偶判断', prompt:'读入一个整数，输出 even 或 odd。', example:'输入：7\n输出：odd', hint:'使用 n % 2。', answer:'int n;\nscanf("%d", &n);\nprintf(n % 2 == 0 ? "even\\n" : "odd\\n");' },
    { title:'三数最大值', prompt:'读入三个整数，输出最大值。', example:'输入：3 9 5\n输出：9', hint:'先把最大值设为第一个数，再逐个比较。', answer:'int a, b, c, max;\nscanf("%d%d%d", &a, &b, &c);\nmax = a;\nif (b > max) max = b;\nif (c > max) max = c;\nprintf("%d\\n", max);' },
    { title:'闰年判断', prompt:'读入年份，判断是否为闰年。能被 400 整除，或能被 4 整除但不能被 100 整除时为闰年。', example:'输入：2024\n输出：yes', hint:'把两个条件用 || 连接，并给第二个条件加括号。', answer:'int year;\nscanf("%d", &year);\nif (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) printf("yes\\n");\nelse printf("no\\n");' }
  ]},
  ch04:{ exercises:[
    { title:'累加到 n', prompt:'读入正整数 n，计算 1 到 n 的和。', example:'输入：5\n输出：15', hint:'sum 从 0 开始，for 循环到 n。', answer:'int n, sum = 0;\nscanf("%d", &n);\nfor (int i = 1; i <= n; i++) sum += i;\nprintf("%d\\n", sum);' },
    { title:'数字位数', prompt:'读入一个非负整数，输出它有几位；0 有 1 位。', example:'输入：1200\n输出：4', hint:'重复执行 n /= 10，并先处理 0。', answer:'int n, count = 0;\nscanf("%d", &n);\nif (n == 0) count = 1;\nwhile (n > 0) { count++; n /= 10; }\nprintf("%d\\n", count);' },
    { title:'质数判断', prompt:'读入大于 1 的整数，判断它是否是质数。', example:'输入：13\n输出：prime', hint:'从 2 检查到 i * i <= n 即可。', answer:'int n, prime = 1;\nscanf("%d", &n);\nfor (int i = 2; i * i <= n; i++) if (n % i == 0) { prime = 0; break; }\nprintf(prime ? "prime\\n" : "not prime\\n");' }
  ]},
  ch05:{ exercises:[
    { title:'平方函数', prompt:'实现 int square(int n)，并在 main 中调用它。', example:'输入：6\n输出：36', hint:'函数返回 n * n。', answer:'int square(int n) { return n * n; }\nint main(void) { int n; scanf("%d", &n); printf("%d\\n", square(n)); }' },
    { title:'最大值函数', prompt:'实现 int max2(int a, int b)，返回两个数中的较大值。', example:'输入：4 9\n输出：9', hint:'用条件表达式或 if 返回结果。', answer:'int max2(int a, int b) { return a > b ? a : b; }\nint main(void) { int a, b; scanf("%d%d", &a, &b); printf("%d\\n", max2(a, b)); }' },
    { title:'递归阶乘', prompt:'实现 long long factorial(int n)，计算 n!，n 为 0 到 20。', example:'输入：5\n输出：120', hint:'0 的阶乘是 1；其他情况调用 factorial(n - 1)。', answer:'long long factorial(int n) {\n  if (n == 0) return 1;\n  return n * factorial(n - 1);\n}' }
  ]},
  ch06:{ exercises:[
    { title:'字符串长度', prompt:'不调用 strlen，实现 size_t my_strlen(const char *s)。', example:'输入：hello\n输出：5', hint:'遇到 \\0 前不断增加计数。', answer:'size_t my_strlen(const char *s) {\n  size_t n = 0;\n  while (s[n] != \'\\0\') n++;\n  return n;\n}' },
    { title:'元音计数', prompt:'读入一个不含空格的字符串，统计 a、e、i、o、u 的数量。', example:'输入：apple\n输出：2', hint:'逐个字符比较，条件可以用 ||。', answer:'int count_vowels(const char *s) {\n  int count = 0;\n  for (int i = 0; s[i] != \'\\0\'; i++)\n    if (s[i]==\'a\'||s[i]==\'e\'||s[i]==\'i\'||s[i]==\'o\'||s[i]==\'u\') count++;\n  return count;\n}' },
    { title:'反转数组', prompt:'读入 5 个整数，原地反转数组后输出。', example:'输入：1 2 3 4 5\n输出：5 4 3 2 1', hint:'第 i 个元素和第 4 - i 个元素交换。', answer:'int a[5];\nfor (int i = 0; i < 5; i++) scanf("%d", &a[i]);\nfor (int i = 0; i < 2; i++) { int t = a[i]; a[i] = a[4-i]; a[4-i] = t; }\nfor (int i = 0; i < 5; i++) printf("%d ", a[i]);' }
  ]},
  ch07:{ exercises:[
    { title:'交换两个值', prompt:'实现 void swap(int *a, int *b)。', example:'输入：3 8\n输出：8 3', hint:'通过 *a 和 *b 访问原变量。', answer:'void swap(int *a, int *b) {\n  int t = *a;\n  *a = *b;\n  *b = t;\n}' },
    { title:'指针求和', prompt:'实现 int array_sum(const int *a, int n)，用指针遍历数组。', example:'输入：1 2 3\n输出：6', hint:'循环中使用 *(a + i)。', answer:'int array_sum(const int *a, int n) {\n  int sum = 0;\n  for (int i = 0; i < n; i++) sum += *(a + i);\n  return sum;\n}' },
    { title:'查找最大值', prompt:'实现 int *find_max(int *a, int n)，返回数组最大元素的地址。', example:'数组：3 9 5\n返回：指向 9 的地址', hint:'max 初始为 a，比较 *(a + i)。', answer:'int *find_max(int *a, int n) {\n  int *max = a;\n  for (int i = 1; i < n; i++) if (a[i] > *max) max = &a[i];\n  return max;\n}' }
  ]},
  ch08:{ exercises:[
    { title:'学生结构体', prompt:'定义 Student，包含 name[20] 和 score，并输出一名学生的信息。', example:'输入：Tom 88\n输出：Tom: 88', hint:'访问结构体变量成员时使用 .。', answer:'typedef struct { char name[20]; int score; } Student;\nStudent s;\nscanf("%19s%d", s.name, &s.score);\nprintf("%s: %d\\n", s.name, s.score);' },
    { title:'成绩等级', prompt:'定义枚举 Grade：FAIL、PASS、GOOD、EXCELLENT；按分数输出对应等级。', example:'输入：92\n输出：EXCELLENT', hint:'先用 if 得到枚举值，再用 switch 输出文字。', answer:'enum Grade { FAIL, PASS, GOOD, EXCELLENT };\nenum Grade grade = score >= 90 ? EXCELLENT : score >= 75 ? GOOD : score >= 60 ? PASS : FAIL;' },
    { title:'最高分学生', prompt:'给定 Student 数组，找出最高分学生并返回其地址。', example:'成绩：70 95 88\n输出：95 对应学生', hint:'保存 Student *best，从第 2 个元素开始比较。', answer:'Student *best_student(Student *a, int n) {\n  Student *best = &a[0];\n  for (int i = 1; i < n; i++) if (a[i].score > best->score) best = &a[i];\n  return best;\n}' }
  ]},
  ch09:{ exercises:[
    { title:'安全打开文件', prompt:'以只读方式打开 data.txt；打开失败时输出 error 并结束。', example:'文件不存在时输出：error', hint:'检查 fopen 的返回值是否为 NULL。', answer:'FILE *file = fopen("data.txt", "r");\nif (file == NULL) { printf("error\\n"); return 1; }\nfclose(file);' },
    { title:'文件求和', prompt:'从 numbers.txt 读取若干整数，计算并输出总和。', example:'文件：1 2 3\n输出：6', hint:'while (fscanf(file, "%d", &n) == 1)。', answer:'int n, sum = 0;\nwhile (fscanf(file, "%d", &n) == 1) sum += n;\nprintf("%d\\n", sum);' },
    { title:'写入成绩单', prompt:'把姓名和分数写入 report.txt，每名学生占一行。', example:'输出文件：Tom 88', hint:'使用 "w" 模式和 fprintf。', answer:'FILE *file = fopen("report.txt", "w");\nif (file == NULL) return 1;\nfprintf(file, "%s %d\\n", name, score);\nfclose(file);' }
  ]},
  ch10:{ exercises:[
    { title:'动态数组求和', prompt:'申请 n 个 int，读入它们并输出总和，最后释放内存。', example:'输入：3 / 1 2 3\n输出：6', hint:'malloc(n * sizeof *a)，最后 free(a)。', answer:'int *a = malloc(n * sizeof *a);\nif (a == NULL) return 1;\nint sum = 0;\nfor (int i = 0; i < n; i++) { scanf("%d", &a[i]); sum += a[i]; }\nprintf("%d\\n", sum);\nfree(a);' },
    { title:'安全最大值宏', prompt:'定义 MAX(a, b) 宏，避免参数表达式优先级错误。', example:'MAX(2 + 1, 4) 的结果是 4', hint:'每个参数和整个表达式都加括号。', answer:'#define MAX(a, b) ((a) > (b) ? (a) : (b))' },
    { title:'设置指定位', prompt:'读入 n 和 k，把 n 的第 k 位设为 1 后输出。', example:'输入：8 1\n输出：10', hint:'第 k 位从 0 开始，使用 n | (1 << k)。', answer:'int n, k;\nscanf("%d%d", &n, &k);\nprintf("%d\\n", n | (1 << k));' }
  ]},
  ch11:{ exercises:[
    { title:'线性查找', prompt:'实现 int find(const int *a, int n, int target)，找到返回下标，没找到返回 -1。', example:'数组：2 5 7，目标：5\n输出：1', hint:'依次比较 a[i] 和 target。', answer:'int find(const int *a, int n, int target) {\n  for (int i = 0; i < n; i++) if (a[i] == target) return i;\n  return -1;\n}' },
    { title:'修复未初始化变量', prompt:'修复下面循环的错误：int sum; for (...) sum += a[i];', example:'数组：1 2 3\n输出：6', hint:'累加器在循环前必须有初值。', answer:'int sum = 0;\nfor (int i = 0; i < n; i++) sum += a[i];' },
    { title:'函数指针比较器', prompt:'声明一个函数指针 cmp，指向 int compare(int a, int b)。', example:'compare(3, 5) 返回负数', hint:'函数指针变量写作 返回类型 (*变量名)(参数)。', answer:'int compare(int a, int b) { return a - b; }\nint (*cmp)(int, int) = compare;' }
  ]},
  ch12:{ exercises:[
    { title:'录入学生', prompt:'实现 read_student，读入一名 Student 的姓名和成绩。', example:'输入：Lily 91', hint:'数组名 name 传给 scanf 时不写 &。', answer:'void read_student(Student *s) {\n  scanf("%19s%d", s->name, &s->score);\n}' },
    { title:'计算最高分', prompt:'实现 best_score，返回 Student 数组中的最高成绩。', example:'成绩：78 93 88\n输出：93', hint:'假设 n 大于 0，max 从 a[0].score 开始。', answer:'int best_score(const Student *a, int n) {\n  int max = a[0].score;\n  for (int i = 1; i < n; i++) if (a[i].score > max) max = a[i].score;\n  return max;\n}' },
    { title:'生成报告', prompt:'实现 save_report，把每名学生写入文件，并在末尾写入最高分。', example:'报告末尾：Best: 93', hint:'遍历数组使用 fprintf，记得关闭文件。', answer:'void save_report(const Student *a, int n) {\n  FILE *file = fopen("report.txt", "w");\n  if (file == NULL) return;\n  for (int i = 0; i < n; i++) fprintf(file, "%s %d\\n", a[i].name, a[i].score);\n  fprintf(file, "Best: %d\\n", best_score(a, n));\n  fclose(file);\n}' }
  ]}
};

const saved = JSON.parse(localStorage.getItem('c-path-progress') || '{}');
saved.completedChapters = saved.completedChapters || [];
saved.practiceDrafts = saved.practiceDrafts || {};
saved.completedPractices = saved.completedPractices || {};
saved.sidebarCollapsed = saved.sidebarCollapsed || false;
let activeId = 'ch01';


function save() { localStorage.setItem('c-path-progress', JSON.stringify(saved)); }
function chapterById(id) { return unifiedChapters.find(chapter => chapter.id === id); }

function updateProgress() {
  const completed = saved.completedChapters.length;
  const percent = Math.round(completed / unifiedChapters.length * 100);
  document.querySelector('#courseDone').textContent = completed;
  document.querySelector('#coursePercent').textContent = `${percent}%`;
  document.querySelector('#courseBar').style.width = `${percent}%`;
}

function updateSidebar() {
  const collapsed = saved.sidebarCollapsed;
  document.querySelector('.workbench').classList.toggle('nav-collapsed', collapsed);
  const button = document.querySelector('#sidebarToggle');
  button.textContent = collapsed ? '›' : '‹';
  button.setAttribute('aria-label', collapsed ? '展开导航栏' : '收起导航栏');
  button.title = collapsed ? '展开导航栏' : '收起导航栏';
}

function renderNav(query = '') {
  const normalized = query.trim().toLowerCase();
  const list = unifiedChapters.filter(chapter => chapter.title.toLowerCase().includes(normalized) || chapter.group.includes(normalized));
  document.querySelector('#chapterNav').innerHTML = list.map((chapter, index) => `<button class="chapter-link ${chapter.id === activeId ? 'active' : ''}" data-chapter="${chapter.id}"><span>${String(index + 1).padStart(2, '0')}</span><b>${chapter.title}</b><small>${chapter.group}</small>${saved.completedChapters.includes(chapter.id) ? '<i>✓</i>' : ''}</button>`).join('') || '<p class="empty-search">未找到匹配章节</p>';
  document.querySelectorAll('[data-chapter]').forEach(button => button.addEventListener('click', () => {
    activeId = button.dataset.chapter;
    renderNav(document.querySelector('#chapterSearch').value);
    renderChapter();
  }));
}

function renderPlan() {
  document.querySelector('#planList').innerHTML = tenDayPlan.map(item => `<button class="plan-item" data-plan="${item.ids[0]}"><span>${item.day}</span><b>${item.ids.map(id => chapterById(id).title).join(' · ')}</b></button>`).join('');
  document.querySelectorAll('[data-plan]').forEach(button => button.addEventListener('click', () => {
    activeId = button.dataset.plan;
    renderNav(document.querySelector('#chapterSearch').value);
    renderChapter();
    document.querySelector('#chapterReader').scrollIntoView({ behavior:'smooth', block:'start' });
  }));
}

function renderChapter() {
  const chapter = chapterById(activeId);
  const source = chapters[chapter.id] || '';
  const lesson = renderLessonMarkdown(source);
  document.querySelector('#chapterTitle').textContent = chapter.title;
  const reader = document.querySelector('#chapterReader');
  reader.innerHTML = `<div class="reader-lesson"></div><section id="practiceWorkspace" class="practice-workspace"></section>`;
  reader.querySelector('.reader-lesson').innerHTML = lesson;
  renderPracticeWorkspace(chapter);
}

function renderPracticeWorkspace(chapter) {
  const exercises = exerciseBank[chapter.id].exercises;
  const render = exerciseIndex => {
    const exercise = exercises[exerciseIndex];
    const key = `${chapter.id}-exercise-${exerciseIndex}`;
    const completed = saved.completedChapters.includes(chapter.id);
    document.querySelector('#practiceWorkspace').innerHTML = `<div class="practice-workspace-head"><div><p class="section-kicker">本章练习</p><h2>完成 3 道代码题</h2></div><div class="practice-steps">${exercises.map((item, index) => `<button class="practice-step ${index === exerciseIndex ? 'active' : ''}" data-exercise="${index}"><span>${index + 1}</span>${item.title}</button>`).join('')}</div></div><div class="practice-panel"><div><span class="practice-type">第 ${exerciseIndex + 1} 题</span><h3>${exercise.prompt}</h3><pre class="exercise-example"><code>${exercise.example}</code></pre><textarea class="code-draft" data-draft="${key}" spellcheck="false" placeholder="在这里写你的 C 代码...">${saved.practiceDrafts[key] || ''}</textarea><label class="practice-check"><input type="checkbox" data-practice-complete="${key}" ${saved.completedPractices[key] ? 'checked' : ''} /> 我已完成这道题</label></div><div class="practice-actions"><button class="reveal-button" data-reveal="hint-${key}">查看提示</button><p id="hint-${key}" class="practice-hint hidden">${exercise.hint}</p><button class="reveal-button" data-reveal="answer-${key}">查看参考答案</button><pre id="answer-${key}" class="practice-answer hidden"><code>${exercise.answer}</code></pre><p class="practice-review"><strong>本章要点：</strong>${chapter.review[0]}</p></div></div><footer class="chapter-end-review"><div><p class="section-kicker">本章复盘</p><h3>学完要能做到</h3><ul>${chapter.review.map(item => `<li>${item}</li>`).join('')}</ul></div><button id="completeChapter" class="secondary-button">${completed ? '已完成本章 ✓' : '标记为已完成'}</button></footer>`;
    document.querySelectorAll('[data-exercise]').forEach(button => button.addEventListener('click', () => render(Number(button.dataset.exercise))));
    document.querySelector('[data-draft]').addEventListener('input', event => { saved.practiceDrafts[event.target.dataset.draft] = event.target.value; save(); });
    document.querySelector('[data-practice-complete]').addEventListener('change', event => { saved.completedPractices[event.target.dataset.practiceComplete] = event.target.checked; save(); });
    document.querySelector('#completeChapter').addEventListener('click', () => {
      if (!saved.completedChapters.includes(chapter.id)) saved.completedChapters.push(chapter.id);
      save(); updateProgress(); renderNav(document.querySelector('#chapterSearch').value); renderChapter();
    });
  };
  render(0);
}

function searchChapters(event) { renderNav(event.target.value); }

document.addEventListener('click', event => {
  const button = event.target.closest('[data-reveal]');
  if (!button) return;
  document.querySelector(`#${button.dataset.reveal}`).classList.toggle('hidden');
});
document.querySelector('#chapterSearch').addEventListener('input', searchChapters);
document.querySelector('#resetProgress').addEventListener('click', () => { localStorage.removeItem('c-path-progress'); location.reload(); });
document.querySelector('#sidebarToggle').addEventListener('click', () => { saved.sidebarCollapsed = !saved.sidebarCollapsed; save(); updateSidebar(); });
updateSidebar();
updateProgress();
renderNav();
renderPlan();
renderChapter();
