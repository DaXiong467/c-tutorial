# 章节结尾复盘 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 将复盘与完成操作移到练习工作区之后。

**Architecture:** `app.js` 将结尾复盘作为练习工作区的一部分渲染；`style.css` 将阅读区改为单列并压缩结尾栏。

**Tech Stack:** HTML、CSS、原生 JavaScript、Node.js 测试。

### Task 1: 布局测试
- [ ] 更新课程测试，断言 `chapter-end-review` 存在且 `chapter-tools` 不存在。
- [ ] 运行 `npm test` 并确认失败。

### Task 2: 重排
- [ ] 修改 `app.js`，正文后渲染练习和结尾复盘；完成按钮留在结尾。
- [ ] 修改 `style.css`，阅读区使用单列，结尾栏紧凑显示。
- [ ] 运行测试、语法和 HTTP 200 检查。
