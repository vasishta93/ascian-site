import { html, attrs, cx } from '../../lib/html.js';

/**
 * Panel: the base card. Ink panel, hairline border, lime corner tick, hover lift.
 * Most cards (practice, case, capability, service, testimonial) are panels.
 */
export const panel = ({ as = 'div', href, cls, style, reveal = true, body }) =>
  html`<${as}${attrs({ class: cx('panel', cls, reveal && 'reveal'), href, style })}>${body}</${as}>`;
