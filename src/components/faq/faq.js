import { html } from '../../lib/html.js';

/**
 * FAQ accordion: one open item at a time (behaviour in src/scripts/site.js).
 * Each question button controls its answer by id; `id` prefixes those ids (change it if two FAQs share a page).
 */
export const faq = (items, { id = 'faq' } = {}) => html`<div class="faq reveal">
  ${items.map((i, n) => html`<div class="faq-item">
    <button class="faq-q" id="${id}-q${n + 1}" aria-expanded="false" aria-controls="${id}-a${n + 1}">${i.q}<span class="plus" aria-hidden="true">+</span></button>
    <div class="faq-a" id="${id}-a${n + 1}" role="region" aria-labelledby="${id}-q${n + 1}">${i.a}</div>
  </div>`)}
</div>`;
