import { html, cx } from '../../lib/html.js';

/**
 * Engagement board (home hero visual): a small kanban that shows an engagement moving.
 * One card is "hot"; site.js steps it through `steps` ([state, week label, column key]) and counts the stats up.
 * columns: [{ key, title, cards: [{ text, state, hot? }] }]. stats: [{ n, suffix?, label, from? }].
 * The rail under the head fills one segment per week; site.js keeps it in step with the week label.
 */
const weekOf = (w) => (w === 'handover' ? 4 : parseInt(String(w).replace(/\D+/, ''), 10) || 1);
export const engagementBoard = ({ label = 'A typical engagement', week, columns, stats, steps = [] }) => html`<div class="eboard-stage reveal">
  <div class="eboard" role="group" aria-label="${label}, illustrative" data-eb-steps='${JSON.stringify(steps)}'>
    <div class="eboard-head"><span class="eboard-live"><i aria-hidden="true"></i>${label}</span><span class="eboard-week" data-eb-week>${week}</span></div>
    <div class="eboard-rail" aria-hidden="true">${[1, 2, 3, 4].map((n) => html`<i${n <= weekOf(week) ? ' class="on"' : ''}></i>`)}</div>
    <div class="eboard-cols">
      ${columns.map((c) => html`<div class="eboard-col" data-col="${c.key}">
        <p class="eboard-col-h">${c.title} <span data-eb-count>${c.cards.length}</span></p>
        ${c.cards.map((k) => html`<div class="${cx('eboard-card', k.hot && 'is-hot')}"${k.hot ? ' data-eb-hot' : ''}>${k.text}<small${k.hot ? ' data-eb-state' : ''}>${k.state}</small></div>`)}
      </div>`)}
    </div>
    <div class="eboard-stats">
      ${stats.map((s) => html`<div><b data-count="${s.n}" data-count-from="${s.from ?? 0}" data-count-suffix="${s.suffix || ''}">${s.n}${s.suffix || ''}</b><span>${s.label}</span></div>`)}
    </div>
  </div>
</div>`;
