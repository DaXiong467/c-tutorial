const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');

const source = readFileSync(new URL('../app.js', `file://${__filename}`), 'utf8');

test('课程数据包含七天路径与实践学习字段', () => {
  assert.match(source, /const roadmap = \[/);
  assert.match(source, /day:'第 7 天'/);
  assert.match(source, /explanation:/);
  assert.match(source, /walkthrough:/);
  assert.match(source, /practice:/);
  assert.match(source, /review:/);
  assert.match(source, /const basics = \[/);
  assert.match(source, /变量与类型/);
  assert.match(source, /编译与调试/);
  assert.match(source, /example:/);
});
