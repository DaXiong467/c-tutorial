# C 基础预习与排版层级 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 增加可学习的 C 基础预习区并提高全站阅读字号。

**Architecture:** `app.js` 新增基础小节数据与渲染函数；`index.html` 增加一个渲染容器；`style.css` 追加字号与基础卡片样式。

**Tech Stack:** HTML、CSS、原生 JavaScript、Node.js 测试。

### Task 1: 测试与基础内容
- [ ] 修改 `tests/learning-content.test.js`，断言 `const basics = [`、8 个基础标题和每项 `example`、`mistake`、`practice` 字段。
- [ ] 运行 `npm test` 并确认失败。
- [ ] 修改 `app.js`，添加八个基础小节并渲染为可切换学习卡，提示和答案复用既有展开逻辑。
- [ ] 运行 `npm test` 与 `node --check app.js`。

### Task 2: 页面与排版
- [ ] 修改 `index.html`，在 7 天路径前增加 `#basics` 容器和导航入口。
- [ ] 修改 `style.css`，正文使用 16px，学习正文使用 15px，辅助文字使用 13px，代码使用 14px；添加基础卡片样式。
- [ ] 确认本地服务的 HTML、CSS、JS 返回 HTTP 200。
