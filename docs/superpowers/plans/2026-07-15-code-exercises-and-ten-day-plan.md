# Code Exercises And Ten-Day Plan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace generic chapter activities with three C coding exercises per chapter and show a ten-day course plan.

**Architecture:** `app.js` will hold the ten-day plan and a three-item `exercises` list for every chapter. The existing practice renderer will select one exercise at a time and persist its draft and completion state with the current localStorage objects. The existing compact practice panel will be reused.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js built-in test runner.

---

### Task 1: Add Source-Level Coverage

**Files:**
- Modify: `D:\study\workshop\tests\learning-content.test.js`
- Test: `D:\study\workshop\tests\learning-content.test.js`

- [x] **Step 1: Write the failing test**

```js
assert.match(source, /const tenDayPlan/);
assert.match(source, /exercises:\[/);
assert.match(source, /本章练习/);
assert.doesNotMatch(source, /读代码/);
```

- [x] **Step 2: Run test to verify it fails**

Run: `npm test`

Expected: FAIL because the app still contains `weeklyPlan` and the old generic activity text.

- [x] **Step 3: Implement the minimum source structure**

Replace `weeklyPlan` with ten clickable days and replace `practiceSteps` with chapter exercise data.

- [x] **Step 4: Run test to verify it passes**

Run: `npm test`

Expected: PASS with one successful test.

### Task 2: Render Coding Exercises

**Files:**
- Modify: `D:\study\workshop\app.js`
- Modify: `D:\study\workshop\index.html`
- Modify: `D:\study\workshop\chapter-end-review.css`

- [x] **Step 1: Add three exercises to each chapter**

Each exercise defines `title`, `prompt`, `example`, `hint`, and `answer`, ordered from basic to integrated coding practice.

- [x] **Step 2: Render the selected exercise**

Render numbered exercise buttons, the prompt, example, code input, hint, answer, and saved completion checkbox. Use a draft key containing the chapter id and exercise index.

- [x] **Step 3: Update the ten-day plan heading**

Change the visible plan heading from `7 天学习计划` to `10 天学习计划`.

- [x] **Step 4: Add compact responsive exercise styles**

Keep the existing practice panel layout and ensure long exercise labels scroll rather than changing card dimensions.

### Task 3: Verify And Commit

**Files:**
- Modify: `D:\study\workshop\tests\learning-content.test.js`
- Modify: `D:\study\workshop\app.js`
- Modify: `D:\study\workshop\index.html`
- Modify: `D:\study\workshop\chapter-end-review.css`

- [x] **Step 1: Run the full checks**

Run: `npm test`, `node --test tests/markdown-renderer.test.js`, and `node --check app.js`.

- [x] **Step 2: Check static resources**

Run HTTP requests for `/`, `/app.js`, `/style.css`, and `/chapter-end-review.css` on `http://127.0.0.1:4173`.

- [x] **Step 3: Commit the verified change**

Run: `git add app.js index.html chapter-end-review.css tests/learning-content.test.js docs/superpowers/plans/2026-07-15-code-exercises-and-ten-day-plan.md` then `git commit -m "feat: add coding exercises and ten-day plan"`.
