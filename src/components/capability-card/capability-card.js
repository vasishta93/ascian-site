import { html } from '../../lib/html.js';

/** Capability card: glyph icon, title, short text. Grid of 4 (`.caps`, layout only). */
export const capabilityCard = ({ icon, title, text }) =>
  html`<div class="panel capability-card reveal"><span class="icon">${icon}</span><h3>${title}</h3><p>${text}</p></div>`;

export const capabilityGrid = (items) => html`<div class="caps">${items.map(capabilityCard)}</div>`;
