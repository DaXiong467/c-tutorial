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

test('保留旧教程的多行 HTML 代码块和提示框结构', () => {
  const html = renderLessonMarkdown('<div class="info-box">\n<h4>提示</h4>\n<p>内容</p>\n</div>\n\n<pre><code class="language-c">\nint n = 1;\n</code></pre>');
  assert.match(html, /<div class="info-box">\s*<h4>提示<\/h4>\s*<p>内容<\/p>\s*<\/div>/);
  assert.match(html, /<pre><code class="language-c">\s*int n = 1;\s*<\/code><\/pre>/);
});
