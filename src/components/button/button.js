import { html, attrs } from '../../lib/html.js';

/**
 * Button: mono uppercase action. Variants: primary (lime fill) | ghost (outline).
 * Renders <a> when href is given, otherwise <button>.
 */
export function button({ label, href, variant = 'primary', arrow = false, rel, type, style } = {}) {
  const cls = `btn btn-${variant}`;
  const inner = html`${label}${arrow ? html` <span class="arr">→</span>` : ''}`;
  return href
    ? html`<a${attrs({ class: cls, href, rel })}>${inner}</a>`
    : html`<button${attrs({ class: cls, type: type || 'button', style })}>${inner}</button>`;
}

/** Row of buttons. align: 'start' (hero/page hero) | 'center' (CTA band). */
export function actions(items, { align = 'start' } = {}) {
  const cls = align === 'center' ? 'cta-actions' : 'hero-actions';
  return html`<div class="${cls}">${items.map(button)}</div>`;
}
