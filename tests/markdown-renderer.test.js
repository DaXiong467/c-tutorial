const assert = require('node:assert/strict');
const { renderLessonMarkdown } = require('../markdown-renderer.js');
const test = require('node:test');

test('将旧教程常用 Markdown 转为课程 HTML', () => {
  const html = renderLessonMarkdown('# 标题\n\n普通段落含 `code`。\n\n- 第一项\n- 第二项\n\n| 名称 | 说明 |\n| --- | --- |\n| C | 语言 |\n\n```c\nint main(void) {}\n```');
  assert.match(html, /<h2>标题<\/h2>/);
  assert.match(html, /<p>普通段落含 <code>code<\/code>。<\/p>/);
  assert.match(html, /<ul><li>第一项<\/li><li>第二项<\/li><\/ul>/);
  assert.match(html, /<table>/);
  assert.match(html, /<pre><code class="language-c">int main/);
});
