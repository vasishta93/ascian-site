import { html, cx } from '../../lib/html.js';

/**
 * Lighthouse: the brand motif ("we light the way"). A line-drawn tower with a lit lamp and green bands.
 * beam: add a slowly turning beam behind it (place inside a positioned, overflow-hidden parent).
 * Decorative: always aria-hidden.
 */
export const lighthouse = ({ beam = false, cls } = {}) => html`${beam ? '<span class="lh-beam" aria-hidden="true"></span>' : ''}<svg class="${cx('lh', cls)}" viewBox="0 0 60 120" aria-hidden="true" focusable="false">
  <circle class="lh-lamp" cx="30" cy="15" r="8"/>
  <path d="M22 10l8-7 8 7z"/><rect x="21" y="10" width="18" height="10" rx="1"/><path d="M24 15h12"/>
  <path d="M18 22h24M20 20v2M40 20v2"/><path d="M22 24l-6 92h28l-6-92z"/>
  <path class="lh-band" d="M20.6 46h18.8M19.2 68h21.6M17.8 90h24.4"/><path d="M8 116h44"/>
</svg>`;
