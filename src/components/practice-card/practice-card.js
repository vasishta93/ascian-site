import { html } from '../../lib/html.js';
import { tagChip } from '../tag-chip/tag-chip.js';

/** Practice card: linked panel with index, category chip, title, text and "Learn more". */
export const practiceCard = ({ idx, chip, title, text, href, more = 'Learn more →' }) => html`<a class="panel practice-card reveal" href="${href}">
  <div class="practice-card-head"><span class="idx">${idx}</span>${tagChip(chip)}</div>
  <h3>${title}</h3>
  <p>${text}</p>
  <span class="more">${more}</span>
</a>`;

export const practiceGrid = (cards) => html`<div class="practice-grid">${cards.map(practiceCard)}</div>`;
