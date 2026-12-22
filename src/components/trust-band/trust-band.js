import { html } from '../../lib/html.js';

/** Trust band: label and optional recognition lines (left) + client logos (right). Full-bleed hairline borders. */
export const trustBand = ({ label, items = [], logos }) => html`<section class="trust" aria-label="Recognition and clients">
  <div class="shell trust-inner">
    <div class="trust-marks">
      <span class="t-label">${label}</span>
      ${items.map((i) => html`<span class="t-item">${i}</span>`)}
    </div>
    <div class="trust-logos">
      ${logos.map((l) => html`<img src="${l.src}" alt="${l.alt}">`)}
    </div>
  </div>
</section>`;
