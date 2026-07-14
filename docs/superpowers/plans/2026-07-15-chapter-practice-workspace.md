# 章节练习工作区 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 在统一课程工作台中增加全宽三步练习和统一排版。

**Architecture:** `app.js` 为每章生成三类练习并本地保存输入和完成状态；`style.css` 定义一致的练习与字体令牌。

**Tech Stack:** HTML、CSS、原生 JavaScript、Node.js 测试。

### Task 1: 练习模型测试
- [ ] 修改课程测试，断言 `practiceSteps`、`renderPracticeWorkspace`、`practiceDrafts` 存在。
- [ ] 运行 `npm test` 并确认失败。

### Task 2: 章节工作区
- [ ] 修改 `app.js`，在章节正文后渲染读代码、补全代码、独立编写三步练习和本地输入保存。
- [ ] 修改 `style.css`，统一字体层级、练习卡、输入区、提示与答案样式。
- [ ] 运行测试与语法检查。

### Task 3: 验证
- [ ] 检查页面、样式、脚本返回 HTTP 200。
- [ ] 提交实现、测试和计划。
