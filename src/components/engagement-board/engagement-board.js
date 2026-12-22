import { html, cx } from '../../lib/html.js';

/**
 * Engagement board (home hero visual): one engagement, told as one card moving left to right.
 * columns: [{ key, title, when, output }]  phases in order; `output` is what the client holds once the phase is done.
 * steps:   [{ col, week, text, state, done }] the card's journey; `done` = how many outputs are complete at that step.
 * start:   the step rendered server-side (the still frame for no-JS and reduced motion). site.js plays the rest.
 * The rail lights up to the card's column; the output tiles tick off as the card passes.
 */
export const engagementBoard = ({ label = 'A typical engagement', columns, steps, start = 0 }) => {
  const s = steps[start];
  const at = columns.findIndex((c) => c.key === s.col);
  return html`<div class="eboard-stage reveal">
  <div class="eboard" role="group" aria-label="${label}, illustrative: ${steps.map((x) => `${x.week}, ${x.text}`).join('; ')}" data-eb-steps='${JSON.stringify(steps).replace(/'/g, '&#39;')}' data-eb-start="${start}">
    <div class="eboard-head" aria-hidden="true"><span class="eboard-live"><i></i>${label}</span><span class="eboard-week" data-eb-week>${s.week}</span></div>
    <div class="eboard-rail" aria-hidden="true">${columns.map((c, i) => html`<i${i <= at ? ' class="on"' : ''}></i>`)}</div>
    <div class="eboard-cols" aria-hidden="true">
      ${columns.map((c, i) => html`<div class="${cx('eboard-col', i === at && 'is-here')}" data-col="${c.key}">
        <p class="eboard-col-h">${c.title} <span>${c.when}</span></p>
        ${i === at ? html`<div class="eboard-card is-hot" data-eb-hot><span data-eb-text>${s.text}</span><small data-eb-state>${s.state}</small></div>` : ''}
      </div>`)}
    </div>
    <ol class="eboard-out" aria-hidden="true">
      ${columns.map((c, i) => html`<li${i < s.done ? ' class="on"' : ''}><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg>${c.output}</li>`)}
    </ol>
  </div>
</div>`;
};
