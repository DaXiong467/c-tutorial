const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');

const source = readFileSync(new URL('../app.js', `file://${__filename}`), 'utf8');

test('统一课程工作台包含12章、搜索和章节渲染', () => {
  assert.match(source, /const unifiedChapters = \[/);
  assert.equal((source.match(/id:'ch\d\d'/g) || []).length, 12);
  assert.match(source, /function renderChapter/);
  assert.match(source, /function searchChapters/);
  assert.match(source, /环境与第一个程序/);
  assert.match(source, /文件操作/);
  assert.match(source, /综合项目实战/);
  assert.match(source, /exerciseBank/);
  assert.match(source, /renderPracticeWorkspace/);
  assert.match(source, /practiceDrafts/);
  assert.match(source, /reader\.querySelector\('\.reader-lesson'\)\.innerHTML = lesson/);
  assert.match(source, /chapter-end-review/);
  assert.doesNotMatch(source, /chapter-tools/);
  assert.match(source, /const tenDayPlan/);
  assert.match(source, /exercises:\[/);
  assert.match(source, /本章练习/);
  assert.doesNotMatch(source, /读代码/);
  assert.match(source, /sidebarCollapsed/);
  assert.match(source, /sidebarToggle/);
});
