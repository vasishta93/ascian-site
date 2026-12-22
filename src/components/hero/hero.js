import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';
import { actions } from '../button/button.js';

/** Home hero: two columns on desktop (copy + visual), stacked under 960px. Eyebrow optional. */
export const hero = ({ eyebrow: eb, title, lede, buttons, visual }) => html`<section class="hero">
  <div class="shell hero-grid">
    <div class="hero-inner">
      ${eb ? eyebrow(eb) : ''}
      <h1 class="display-xl hero-head">${title}</h1>
      <p class="lede">${lede}</p>
      ${actions(buttons)}
    </div>
    ${visual}
  </div>
</section>`;
