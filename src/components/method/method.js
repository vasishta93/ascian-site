import { html } from '../../lib/html.js';

/** Method: 4 joined cells (label/number, title, text). Used for the 4-step method and Leadership roles. */
export const method = (items) => html`<div class="method joined reveal">
  ${items.map((s) => html`<div class="method-step"><span class="n">${s.n}</span><h3>${s.title}</h3><p>${s.text}</p></div>`)}
</div>`;
