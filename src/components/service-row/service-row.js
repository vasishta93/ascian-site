import { html, attrs } from '../../lib/html.js';
import { tagChip } from '../tag-chip/tag-chip.js';

/**
 * Service row: big numeral, category chip, title, text, right-hand CTA.
 * With `href` the whole row is a link (home). With `cta` only the CTA is a link (services page).
 */
export const serviceRow = ({ n, chip, title, text, note, href, ctaText, cta, id }) => {
  const body = html`<span class="n">${n}</span>
  <div>
    ${tagChip(chip)}
    <h3>${title}</h3>
    <p>${text}${note ? html` <b style="color:var(--fg);font-weight:500;">${note}</b>` : ''}</p>
  </div>`;
  return href
    ? html`<a${attrs({ class: 'svc-row reveal', href, style: 'text-decoration:none;', id })}>
  ${body}
  <span class="cta">${ctaText}</span>
</a>`
    : html`<div${attrs({ class: 'svc-row reveal', id })}>
  ${body}
  <a class="cta" href="${cta.href}">${cta.label}</a>
</div>`;
};

export const serviceList = (rows) => html`<div class="svc-list">${rows.map(serviceRow)}</div>`;
