import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';
import { actions } from '../button/button.js';

/** Interior page hero: eyebrow, the page's single h1 (display-xl), lede, optional actions. */
export const pageHero = ({ eyebrow: eb, title, lede, buttons }) => html`<section class="page-hero">
  <div class="shell">
    ${eyebrow(eb)}
    <h1 class="display-xl">${title}</h1>
    <p class="lede">${lede}</p>
    ${buttons ? actions(buttons) : ''}
  </div>
</section>`;
