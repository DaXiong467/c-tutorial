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

const weeklyPlan = [
  { day:'第 1 天', ids:['ch01','ch02'] }, { day:'第 2 天', ids:['ch03','ch04'] }, { day:'第 3 天', ids:['ch05','ch06'] },
  { day:'第 4 天', ids:['ch07'] }, { day:'第 5 天', ids:['ch08','ch09'] }, { day:'第 6 天', ids:['ch10','ch11'] }, { day:'第 7 天', ids:['ch12'] }
];

const saved = JSON.parse(localStorage.getItem('c-path-progress') || '{}');
saved.completedChapters = saved.completedChapters || [];
saved.practiceDrafts = saved.practiceDrafts || {};
saved.completedPractices = saved.completedPractices || {};
let activeId = 'ch01';

const practiceSteps = [
  { type:'读代码', prompt:'阅读本章示例，写出你认为最容易出错的一行，并解释原因。', hint:'从变量初值、边界条件和资源生命周期三个角度检查。' },
  { type:'补全代码', prompt:'根据本章重点，补全关键语句，使示例能达到预期结果。', hint:'先确定输入、输出和需要修改的变量。' },
  { type:'独立编写', prompt:'完成下面的章节任务，并在本机 IDE 中用样例验证。', hint:'先写函数签名，再完成最小正确逻辑。' }
];

function save() { localStorage.setItem('c-path-progress', JSON.stringify(saved)); }
function chapterById(id) { return unifiedChapters.find(chapter => chapter.id === id); }

function updateProgress() {
  const completed = saved.completedChapters.length;
  const percent = Math.round(completed / unifiedChapters.length * 100);
  document.querySelector('#courseDone').textContent = completed;
  document.querySelector('#coursePercent').textContent = `${percent}%`;
  document.querySelector('#courseBar').style.width = `${percent}%`;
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
  document.querySelector('#planList').innerHTML = weeklyPlan.map(item => `<button class="plan-item" data-plan="${item.ids[0]}"><span>${item.day}</span><b>${item.ids.map(id => chapterById(id).title).join(' · ')}</b></button>`).join('');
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
  const activeStep = 0;
  const render = stepIndex => {
    const step = practiceSteps[stepIndex];
    const key = `${chapter.id}-${stepIndex}`;
    const task = stepIndex === 2 ? chapter.practice : step.prompt;
    const answer = stepIndex === 2 ? chapter.answer : stepIndex === 1 ? chapter.answer : chapter.review.join('\n');
    const completed = saved.completedChapters.includes(chapter.id);
    document.querySelector('#practiceWorkspace').innerHTML = `<div class="practice-workspace-head"><div><p class="section-kicker">动手练习</p><h2>写出来，才算学会</h2></div><div class="practice-steps">${practiceSteps.map((item, index) => `<button class="practice-step ${index === stepIndex ? 'active' : ''}" data-step="${index}"><span>${index + 1}</span>${item.type}</button>`).join('')}</div></div><div class="practice-panel"><div><span class="practice-type">${step.type}</span><h3>${task}</h3><p class="practice-constraint">验证样例：请在本机 IDE 中使用至少两组输入运行并记录结果。</p><textarea class="code-draft" data-draft="${key}" spellcheck="false" placeholder="在这里写你的 C 代码或解题思路...">${saved.practiceDrafts[key] || ''}</textarea><label class="practice-check"><input type="checkbox" data-practice-complete="${key}" ${saved.completedPractices[key] ? 'checked' : ''} /> 我已完成这一题</label></div><div class="practice-actions"><button class="reveal-button" data-reveal="hint-${key}">查看提示</button><p id="hint-${key}" class="practice-hint hidden">${step.hint}</p><button class="reveal-button" data-reveal="answer-${key}">查看参考答案</button><pre id="answer-${key}" class="practice-answer hidden"><code>${answer}</code></pre><p class="practice-review"><strong>复盘：</strong>${chapter.review[0]}</p></div></div><footer class="chapter-end-review"><div><p class="section-kicker">本章复盘</p><h3>学完要能做到</h3><ul>${chapter.review.map(item => `<li>${item}</li>`).join('')}</ul></div><button id="completeChapter" class="secondary-button">${completed ? '已完成本章 ✓' : '标记为已完成'}</button></footer>`;
    document.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => render(Number(button.dataset.step))));
    document.querySelector('[data-draft]').addEventListener('input', event => { saved.practiceDrafts[event.target.dataset.draft] = event.target.value; save(); });
    document.querySelector('[data-practice-complete]').addEventListener('change', event => { saved.completedPractices[event.target.dataset.practiceComplete] = event.target.checked; save(); });
    document.querySelector('#completeChapter').addEventListener('click', () => {
      if (!saved.completedChapters.includes(chapter.id)) saved.completedChapters.push(chapter.id);
      save(); updateProgress(); renderNav(document.querySelector('#chapterSearch').value); renderChapter();
    });
  };
  render(activeStep);
}

function searchChapters(event) { renderNav(event.target.value); }

document.addEventListener('click', event => {
  const button = event.target.closest('[data-reveal]');
  if (!button) return;
  document.querySelector(`#${button.dataset.reveal}`).classList.toggle('hidden');
});
document.querySelector('#chapterSearch').addEventListener('input', searchChapters);
document.querySelector('#resetProgress').addEventListener('click', () => { localStorage.removeItem('c-path-progress'); location.reload(); });
updateProgress();
renderNav();
renderPlan();
renderChapter();
