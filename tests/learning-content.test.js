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
  assert.match(source, /practiceSteps/);
  assert.match(source, /renderPracticeWorkspace/);
  assert.match(source, /practiceDrafts/);
  assert.match(source, /reader\.querySelector\('\.reader-lesson'\)\.innerHTML = lesson/);
  assert.match(source, /chapter-end-review/);
  assert.doesNotMatch(source, /chapter-tools/);
});
