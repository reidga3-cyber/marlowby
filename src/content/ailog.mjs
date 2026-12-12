// ailog.mjs
// Turns AI-USAGE-LOG.md (a Markdown table) into the logbook on ai-usage.html.
// The .md file stays the single source: add a row there, run npm run pages,
// and the styled page updates itself.

import { readFileSync } from 'node:fs';

// Make text safe to place inside HTML, and show `code` in a code font
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

// "2026-12-04" -> "December 4, 2026" (built by hand so it never depends on the computer's language)
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };

export function aiLog() {
  const rows = readFileSync('AI-USAGE-LOG.md', 'utf8')
    .split('\n')
    .filter((l) => /^\|\s*\d{4}-\d{2}-\d{2}/.test(l)) // only the dated table rows
    .map((l) => l.slice(1, -1).split('|').map((c) => c.trim()));

  // Group entries by date, keeping the order they were written in
  const days = new Map();
  for (const [date, tool, topic, how, team] of rows) {
    if (!days.has(date)) days.set(date, []);
    days.get(date).push({ tool, topic, how, team });
  }

  const tools = [...new Set(rows.map((r) => r[1]))];
  let html = `<p class="ai-log__summary"><b>${rows.length}</b> entries over <b>${days.size}</b> working days. Tool used: ${tools.map(inline).join(', ')}.</p>\n`;
  for (const [date, entries] of days) {
    html += `        <section class="ai-log__day" aria-labelledby="day-${date}">
          <h2 class="ai-log__date" id="day-${date}"><time datetime="${date}">${longDate(date)}</time></h2>
          <ol class="ai-log__entries">\n`;
    for (const e of entries) {
      html += `            <li class="ai-entry">
              <h3 class="ai-entry__topic">${inline(e.topic)}</h3>
              <dl class="ai-entry__split">
                <div><dt>What AI did</dt><dd>${inline(e.how)}</dd></div>
                <div><dt>What our team did</dt><dd>${inline(e.team === '—' ? 'Nothing extra needed' : e.team)}</dd></div>
              </dl>${tools.length > 1 ? `\n              <p class="ai-entry__tool">${inline(e.tool)}</p>` : ''}
            </li>\n`;
    }
    html += `          </ol>
        </section>\n`;
  }
  return html.trimEnd();
}
