# 旧版 C 教程内容整合 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 将旧版 12 章教程内容融入当前紧凑学习界面。

**Architecture:** 扩充 `app.js` 的基础、进阶、综合练习数据与渲染；保持 `index.html` 布局，使用当前 CSS 组件。

**Tech Stack:** 原生 JavaScript、HTML、CSS、Node.js 测试。

### Task 1: 内容检查
- [ ] 修改 `tests/learning-content.test.js`，断言 `文件操作`、`调试`、`综合项目` 与 10 个进阶模块存在。
- [ ] 运行 `npm test` 并确认失败。

### Task 2: 课程整合
- [ ] 修改 `app.js`：将旧教程的程序结构、编译流程、格式化输入输出、二维数组、指针运算、联合体、realloc、条件编译、文件读写、调试与项目实战内容写入当前数据结构。
- [ ] 新增文件操作与调试模块，更新 7 天路径和综合练习。
- [ ] 运行 `npm test` 与 `node --check app.js`。

### Task 3: 验证与提交
- [ ] 确认页面、CSS 与 JS 返回 HTTP 200。
- [ ] 提交 `app.js`、测试与本计划。
