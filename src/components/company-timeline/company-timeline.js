import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';
import { actions } from '../button/button.js';
import { lighthouse } from '../lighthouse/lighthouse.js';

/**
 * Company timeline: the organisation's arc as stops on a line that fills to "now" when revealed.
 * stops: [{ when, title, text }] (the last is the present). logos: optional [{ src, alt }] footer row.
 * Heading level: h2 by default; pass level 3 when it sits under another section heading.
 */
export const companyTimeline = ({ eyebrow: eb, title, side, stops, logos, logosLabel = 'Worked with' }) => html`<div class="ctl reveal">
  <div class="ctl-head"><div>${eb ? eyebrow(eb) : ''}<h2 class="display-m">${title}</h2></div>${side ? html`<p>${side}</p>` : ''}</div>
  <ol class="ctl-track">
    ${stops.map((s, i) => html`<li style="--i:${i}"><span class="ctl-when">${s.when}</span><h3>${s.title}</h3><p>${s.text}</p></li>`)}
  </ol>
  ${logos ? html`<div class="ctl-foot"><span>${logosLabel}</span><div class="ctl-logos">${logos.map((l) => html`<img src="${l.src}" alt="${l.alt}">`)}</div></div>` : ''}
</div>`;

/** CTA strip: a slim green-tinted ask beside a lighthouse whose lamp turns; heading and line, then buttons. */
export const ctaStrip = ({ title, text, buttons }) => html`<div class="cta-strip reveal">
  ${lighthouse({ beam: true })}
  <div><h2>${title}</h2><p>${text}</p></div>
  ${actions(buttons)}
</div>`;
