import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';

/** Feature split: two-column layout (copy left, figure/panel right), stacked under 960px. */
export const featureSplit = ({ left, right }) => html`<div class="founder">
  ${left}
  ${right}
</div>`;

/** Copy column: eyebrow, display-m h2, paragraphs and an optional action (raw HTML). */
export const featureCopy = ({ eyebrow: eb, title, body }) => html`<div class="founder-copy reveal">
  ${eyebrow(eb)}
  <h2 class="display-m">${title}</h2>
  ${body}
</div>`;

/** Figure column: 4:5 cropped image with a lime caption tab. */
export const featureFigure = ({ src, alt, caption }) => html`<figure class="founder-fig reveal">
  <img src="${src}" alt="${alt}">
  <figcaption class="cap">${caption}</figcaption>
</figure>`;
