import { html } from '../../lib/html.js';

/** Values: 5 numbered promise cards in a row (2 cols under 960px, 1 under 640px). */
export const values = (items) => html`<div class="values reveal">
  ${items.map((v) => html`<div class="value"><span class="n">${v.n}</span><h3>${v.title}</h3><p>${v.text}</p></div>`)}
</div>`;
