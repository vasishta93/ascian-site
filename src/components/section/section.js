import { html, cx, attrs } from '../../lib/html.js';

/**
 * Section: vertical rhythm wrapper + centred shell.
 * size: 'default' | 'tight'. Extra classes via cls (e.g. 'cta').
 */
export const section = ({ id, size = 'default', cls, body }) =>
  html`<section${attrs({ class: cx('section', size === 'tight' && 'section--tight', cls), id })}>
  <div class="shell">
    ${body}
  </div>
</section>`;
