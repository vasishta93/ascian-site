import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';
import { actions } from '../button/button.js';

/** Founder card: small portrait, name, short bio and a link (Home closing). */
export const founderCard = ({ eyebrow: eb = 'Led by', name, text, href, linkLabel, img }) => html`<div class="founder-card reveal">
  <img src="${img.src}" alt="${img.alt}">
  <div>${eyebrow(eb)}<h3>${name}</h3><p>${text}</p><a class="link" href="${href}">${linkLabel} →</a></div>
</div>`;

/** CTA panel: the lime-tinted closing ask. */
export const ctaPanel = ({ title, text, buttons }) => html`<div class="cta-panel reveal">
  <h2 class="display-m">${title}</h2>
  <p>${text}</p>
  ${actions(buttons)}
</div>`;

/** Closing duo: founder card and CTA panel side by side, stacked under 900px. */
export const closingDuo = ({ id, left, right }) => html`<section class="section"${id ? ` id="${id}"` : ''}>
  <div class="shell closing-duo">${left}${right}</div>
</section>`;
