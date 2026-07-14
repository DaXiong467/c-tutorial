# C Path 一周实践学习 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将 C Path 变为含八个深入模块、七天路径和代码实践复习的一周学习网站。

**Architecture:** 保持静态单页架构。`app.js` 以扩充后的课程数据驱动模块、练习与复习卡渲染；`index.html` 更新页面标签和容器文案；`style.css` 为新增元素提供与现有卡片一致的样式。

**Tech Stack:** HTML、CSS、原生 JavaScript、Node.js 内建测试运行器、Python 静态 HTTP 服务。

---

### Task 1: 建立课程内容结构检查

**Files:**
- Create: `D:/study/workshop/tests/learning-content.test.js`
- Modify: `D:/study/workshop/package.json`
- Test: `D:/study/workshop/tests/learning-content.test.js`

- [ ] 编写 Node 内建测试：读取 `app.js` 并断言其含 `const roadmap = [`、`day:'第 7 天'`、`explanation:`、`walkthrough:`、`practice:`、`review:`。
- [ ] 运行 `node --test tests/learning-content.test.js`，确认现有代码因缺失上述字段而失败。
- [ ] 在 `package.json` 新增 `"test": "node --test tests/learning-content.test.js"`。
- [ ] 提交测试基础：`git add package.json tests/learning-content.test.js && git commit -m "test: cover practice learning content structure"`。

### Task 2: 扩充课程数据与模块渲染

**Files:**
- Modify: `D:/study/workshop/app.js`
- Test: `D:/study/workshop/tests/learning-content.test.js`

- [ ] 为八个课程对象各添加具体的 `explanation`、三步 `walkthrough`、两项 `practice` 与三条 `review`；每项练习都有 `title`、`task`、`hint`、`answer`、`review`。
- [ ] 在 `renderCourse` 中渲染“初学者解释”“一步步推演”“练习”和“学完回顾”；提示与答案初始带 `hidden` 类，通过按钮切换显示。
- [ ] 用 `saved.practices` 保存练习复选框状态，不执行用户输入的 C 代码。
- [ ] 运行 `npm test` 与 `node --check app.js`，两项均应成功。
- [ ] 提交课程深化：`git add app.js && git commit -m "feat: add guided code practice to each module"`。

### Task 3: 更新一周路径与代码自测

**Files:**
- Modify: `D:/study/workshop/app.js`
- Modify: `D:/study/workshop/index.html`
- Test: `D:/study/workshop/tests/learning-content.test.js`

- [ ] 定义七天 `roadmap`：指针、数组与字符串、结构体与枚举、位运算与宏、动态内存、函数指针与基础数据结构、综合复盘；由 `renderRoadmap` 渲染。
- [ ] 以 `title`、`prompt`、`hint`、`answer`、`review` 结构的代码自测替代选择题；移除选项按钮、答对计数和对应处理函数。
- [ ] 将页面文案改为“7 天集中学习”和“代码自测”，说明先写思路，再展开提示与参考答案。
- [ ] 运行 `npm test` 与 `node --check app.js`，两项均应成功。
- [ ] 提交路径和自测：`git add app.js index.html && git commit -m "feat: replace weekly plan and quizzes with code practice"`。

### Task 4: 补齐样式与验证

**Files:**
- Modify: `D:/study/workshop/style.css`
- Test: `D:/study/workshop/tests/learning-content.test.js`

- [ ] 为 `.module-explanation`、`.walkthrough-list`、`.module-practice`、`.practice-detail`、`.practice-answer`、`.review-list`、`.code-self-check` 增加与既有 UI 一致的紧凑样式；移动端维持单列。
- [ ] 运行 `npm test`、`node --check app.js` 和 `Invoke-WebRequest -UseBasicParsing http://127.0.0.1:4173/`；前两项成功，页面应返回 HTTP 200。
- [ ] 提交样式与计划：`git add style.css docs/superpowers/plans/2026-07-15-c-path-one-week-practice.md && git commit -m "style: support guided practice learning layout"`。
