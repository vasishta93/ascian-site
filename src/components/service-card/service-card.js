import { html } from '../../lib/html.js';

/** Service card: pill label (`.dur`), title, text, key/value footer (`.for`). Grid of 3 (`.service-grid`, layout only). */
export const serviceCard = ({ label, title, text, meta }) => html`<article class="panel service-card reveal">
  <span class="dur">${label}</span>
  <h3>${title}</h3>
  <p>${text}</p>
  <div class="for"><b>${meta.key}</b> ${meta.value}</div>
</article>`;

export const serviceGrid = (items) => html`<div class="service-grid">${items.map(serviceCard)}</div>`;
