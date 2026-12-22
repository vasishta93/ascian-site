import { html, attrs, cx } from '../../lib/html.js';

/**
 * Button: mono action (sentence case). Variants: primary (green fill) | ghost (outline).
 * Renders <a> when href is given, otherwise <button>.
 */
export function button({ label, href, variant = 'primary', arrow = false, rel, type, style } = {}) {
  const cls = `btn btn-${variant}`;
  const inner = html`${label}${arrow ? html` <span class="arr">→</span>` : ''}`;
  return href
    ? html`<a${attrs({ class: cls, href, rel })}>${inner}</a>`
    : html`<button${attrs({ class: cls, type: type || 'button', style })}>${inner}</button>`;
}

/** Row of buttons (`.actions`). align: 'start' (hero/page hero) | 'center' (CTA band, `.actions--center`). */
export function actions(items, { align = 'start' } = {}) {
  return html`<div class="${cx('actions', align === 'center' && 'actions--center')}">${items.map(button)}</div>`;
}
