(function (root) {
  function inline(text) {
    return text.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function renderTable(lines) {
    const cells = line => line.slice(1, -1).split('|').map(cell => inline(cell.trim()));
    const header = cells(lines[0]);
    const rows = lines.slice(2).map(line => `<tr>${cells(line).map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');
    return `<table><thead><tr>${header.map(cell => `<th>${cell}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  function renderLessonMarkdown(markdown) {
    const protectedBlocks = [];
    const protectedMarkdown = markdown.replace(/<pre[\s\S]*?<\/pre>|<div class="(?:info-box|tip-box|warning-box|chapter-meta)"[\s\S]*?<\/div>/g, block => {
      const token = `@@COURSE_BLOCK_${protectedBlocks.length}@@`;
      protectedBlocks.push(block);
      return token;
    });
    const blocks = protectedMarkdown.replace(/\r/g, '').split('\n');
    const html = [];
    let index = 0;
    while (index < blocks.length) {
      const line = blocks[index];
      if (!line.trim()) { index++; continue; }
      const fenced = line.match(/^```(\w*)/);
      if (fenced) {
        const code = [];
        index++;
        while (index < blocks.length && !blocks[index].startsWith('```')) code.push(blocks[index++]);
        html.push(`<pre><code class="language-${fenced[1] || 'c'}">${code.join('\n')}</code></pre>`);
        index++;
      } else if (/^\|.*\|$/.test(line) && /^\|[\s|:-]+\|$/.test(blocks[index + 1] || '')) {
        const table = [line, blocks[++index]];
        while (/^\|.*\|$/.test(blocks[index + 1] || '')) table.push(blocks[++index]);
        html.push(renderTable(table));
        index++;
      } else if (/^[-*] /.test(line)) {
        const items = [];
        while (/^[-*] /.test(blocks[index] || '')) items.push(`<li>${inline(blocks[index++].slice(2))}</li>`);
        html.push(`<ul>${items.join('')}</ul>`);
      } else if (/^\d+\. /.test(line)) {
        const items = [];
        while (/^\d+\. /.test(blocks[index] || '')) items.push(`<li>${inline(blocks[index++].replace(/^\d+\. /, ''))}</li>`);
        html.push(`<ol>${items.join('')}</ol>`);
      } else if (/^### /.test(line)) { html.push(`<h4>${inline(line.slice(4))}</h4>`); index++; }
      else if (/^## /.test(line)) { html.push(`<h3>${inline(line.slice(3))}</h3>`); index++; }
      else if (/^# /.test(line)) { html.push(`<h2>${inline(line.slice(2))}</h2>`); index++; }
      else if (/^</.test(line) || /^<[^>]+>/.test(line)) { html.push(line); index++; }
      else {
        const paragraph = [line];
        while (blocks[index + 1] && !/^#|^[-*] |^\d+\. |^\||^```|^</.test(blocks[index + 1])) paragraph.push(blocks[++index]);
        html.push(`<p>${inline(paragraph.join(' '))}</p>`);
        index++;
      }
    }
    return html.join('\n').replace(/@@COURSE_BLOCK_(\d+)@@/g, (_, index) => protectedBlocks[Number(index)]);
  }

  root.renderLessonMarkdown = renderLessonMarkdown;
  if (typeof module !== 'undefined') module.exports = { renderLessonMarkdown };
}(typeof window === 'undefined' ? globalThis : window));
