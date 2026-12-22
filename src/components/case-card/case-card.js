import { html } from '../../lib/html.js';
import { tag } from '../eyebrow/eyebrow.js';

/**
 * Case card: client result. Kicker + logo (or text tag), title, description, 2×2 metric grid.
 * metric: { num, small?, label }. `ai` appends the "AI in the work" clause when showAi is true.
 */
export const caseCard = ({ kicker, logo, label, title, desc, ai, showAi = false, metrics }) => html`<article class="panel panel--tick case-card reveal">
  <div class="case-top">
    <span class="case-kicker">${kicker}</span>
    ${logo ? html`<img class="case-logo" src="${logo.src}" alt="${logo.alt}">` : tag(label)}
  </div>
  <h3>${title}</h3>
  <p class="desc">${desc}${showAi && ai ? html` <em>AI in the work:</em> ${ai}` : ''}</p>
  <div class="case-metrics joined">
    ${metrics.map((m) => html`<div><div class="m-num">${m.num}${m.small ? html` <small>${m.small}</small>` : ''}</div><div class="m-label">${m.label}</div></div>`)}
  </div>
</article>`;

export const caseGrid = (cards, opts = {}) =>
  html`<div class="case-grid${cards.length === 3 ? ' case-grid--3' : ''}">${cards.map((c) => caseCard({ ...c, ...opts }))}</div>`;
