# 统一 C 课程工作台 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 以单一 12 章课程替换重复的学习区块。

**Architecture:** `legacy-chapters.js` 提供完整正文，`app.js` 提供章节元数据、搜索、进度、计划与练习；`index.html` 只保留工作台布局。

**Tech Stack:** HTML、CSS、原生 JavaScript、Node.js 测试。

### Task 1: 统一数据测试
- [ ] 修改 `tests/learning-content.test.js`，断言 `unifiedChapters`、`renderChapter`、`searchChapters` 和 12 章内容存在。
- [ ] 运行 `npm test` 并确认失败。

### Task 2: 工作台重构
- [ ] 修改 `index.html` 为目录、搜索、进度、7 天计划与单一章节阅读区。
- [ ] 修改 `app.js`，使目录、搜索、计划和完成状态全部基于 `unifiedChapters`；在阅读区组合旧教程正文与当前练习。
- [ ] 修改 `style.css`，使用紧凑双栏学习工作台布局。

### Task 3: 验证
- [ ] 运行 `npm test`、`node --check app.js` 和 HTTP 200 检查。
- [ ] 提交页面、脚本、样式、测试和计划。
