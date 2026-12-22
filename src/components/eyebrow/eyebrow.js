import { html } from '../../lib/html.js';

/** Eyebrow: sentence-case mono label with a leading hairline rule. Styles live in styles/typography.css. */
export const eyebrow = (text) => html`<span class="eyebrow">${text}</span>`;

/** Data tag: small sentence-case mono muted label (no border). */
export const tag = (text) => html`<span class="tag">${text}</span>`;
