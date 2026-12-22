import { html } from '../../lib/html.js';

/** FAQ accordion: one open item at a time (behaviour in src/scripts/site.js). */
export const faq = (items) => html`<div class="faq reveal">
  ${items.map((i) => html`<div class="faq-item">
    <button class="faq-q" aria-expanded="false">${i.q}<span class="plus">+</span></button>
    <div class="faq-a">${i.a}</div>
  </div>`)}
</div>`;
