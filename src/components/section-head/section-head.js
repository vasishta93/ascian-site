import { html } from '../../lib/html.js';
import { eyebrow } from '../eyebrow/eyebrow.js';

/** Section head: eyebrow + display-l h2 on the left, optional muted side note on the right. */
export const sectionHead = ({ eyebrow: eb, title, side }) => html`<div class="sec-head reveal">
  <div>${eyebrow(eb)}<h2 class="display-l">${title}</h2></div>
  ${side ? html`<p class="side">${side}</p>` : ''}
</div>`;
