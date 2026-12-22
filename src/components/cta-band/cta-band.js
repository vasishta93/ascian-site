import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';
import { actions } from '../button/button.js';
import { section } from '../section/section.js';

/** CTA band: centred closing section. Eyebrow, display-l h2, optional lede, buttons, optional email line. */
export const ctaBand = ({ eyebrow: eb, title, lede, buttons, email }) => section({
  cls: 'cta',
  body: html`${eyebrow(eb)}
    <h2 class="display-l">${title}</h2>
    ${lede ? html`<p class="lede">${lede}</p>` : ''}
    ${actions(buttons, { align: 'center' })}
    ${email ? html`<a class="cta-email" href="mailto:${email}">${email}</a>` : ''}`,
});
