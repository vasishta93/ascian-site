import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';
import { actions } from '../button/button.js';

/**
 * Home hero: two columns on desktop (copy + visual), stacked under 960px. Eyebrow optional.
 * floor: a perspective grid that rolls toward the viewer behind the visual (depth cue).
 * proof: [{ n, suffix?, from?, label }] company figures under the buttons; they count up once.
 * The headline words rise in on load (site.js wraps them; CSS in hero.css).
 */
export const hero = ({ eyebrow: eb, title, lede, buttons, visual, proof, floor = false }) => html`<section class="hero">
  ${floor ? '<div class="hero-floor" aria-hidden="true"></div>' : ''}
  <div class="shell hero-grid">
    <div class="hero-inner">
      ${eb ? eyebrow(eb) : ''}
      <h1 class="display-xl hero-head">${title}</h1>
      <p class="lede">${lede}</p>
      ${actions(buttons)}
      ${proof ? html`<ul class="hero-proof">${proof.map((p) => html`<li><b data-count="${p.n}" data-count-from="${p.from ?? 0}" data-count-suffix="${p.suffix || ''}">${p.n}${p.suffix || ''}</b> ${p.label}</li>`)}</ul>` : ''}
    </div>
    ${visual}
  </div>
</section>`;
