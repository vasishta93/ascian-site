import { html } from '../../lib/html.js';

/** Impact strip: 4 big green numerals with mono labels in a joined bar (2×2 under 960px). */
export const impactStrip = (items) => html`<div class="impact reveal">
  ${items.map((i) => html`<div class="impact-cell"><div class="num">${i.num}</div><div class="label">${i.label}</div></div>`)}
</div>`;
