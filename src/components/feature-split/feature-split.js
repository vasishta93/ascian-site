import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';

/** Feature split: two-column layout (copy left, figure/panel right), stacked under 960px. */
export const featureSplit = ({ left, right }) => html`<div class="feature-split">
  ${left}
  ${right}
</div>`;

/** Copy column: eyebrow, display-m h2, paragraphs and an optional action (raw HTML).
 *  In body, use `.feature-split-quote` for a mono motto line and `.link` for accent links. */
export const featureCopy = ({ eyebrow: eb, title, body }) => html`<div class="feature-split-copy reveal">
  ${eyebrow(eb)}
  <h2 class="display-m">${title}</h2>
  ${body}
</div>`;

/** Figure column: 4:5 cropped image with a green caption tab. */
export const featureFigure = ({ src, alt, caption }) => html`<figure class="feature-split-fig reveal">
  <img src="${src}" alt="${alt}">
  <figcaption class="feature-split-cap">${caption}</figcaption>
</figure>`;
