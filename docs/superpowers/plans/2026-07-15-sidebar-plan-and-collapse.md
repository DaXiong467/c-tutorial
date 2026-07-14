# Sidebar Plan And Collapse Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Place the ten-day plan in the left navigation and let desktop users collapse that navigation.

**Architecture:** `index.html` moves the existing plan list into the sidebar. `app.js` persists a `sidebarCollapsed` value in the existing saved object. A small stylesheet adds desktop collapse and mobile reset rules without changing lesson content.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js built-in test runner.

---

### Task 1: Add A Failing Navigation Test

**Files:**
- Modify: `D:\study\workshop\tests\learning-content.test.js`
- Test: `D:\study\workshop\tests\learning-content.test.js`

- [x] **Step 1: Add assertions**

```js
assert.match(source, /sidebarCollapsed/);
assert.match(source, /sidebarToggle/);
```

- [x] **Step 2: Run `npm test`**

Expected: FAIL because the collapse state and handler do not yet exist.

### Task 2: Move And Collapse The Navigation

**Files:**
- Modify: `D:\study\workshop\index.html`
- Modify: `D:\study\workshop\app.js`
- Modify: `D:\study\workshop\chapter-end-review.css`

- [x] **Step 1: Move `#planList` into the sidebar and add `#sidebarToggle`.**
- [x] **Step 2: Persist and apply the collapse state from `app.js`.**
- [x] **Step 3: Add desktop collapse and mobile expanded rules.**
- [x] **Step 4: Run `npm test` and `node --check app.js`.**

### Task 3: Verify And Commit

**Files:**
- Modify: `D:\study\workshop\index.html`
- Modify: `D:\study\workshop\app.js`
- Modify: `D:\study\workshop\chapter-end-review.css`
- Modify: `D:\study\workshop\tests\learning-content.test.js`

- [x] **Step 1: Run `npm test` and `node --test tests/markdown-renderer.test.js`.**
- [x] **Step 2: Request `/`, `/app.js`, `/style.css`, and `/chapter-end-review.css` from the local service.**
- [x] **Step 3: Commit the verified files with message `feat: move plan into collapsible sidebar`.**
