import { html } from '../../lib/html.js';

/** Eyebrow: mono uppercase label with a leading lime rule. Styles live in styles/typography.css. */
export const eyebrow = (text) => html`<span class="eyebrow">${text}</span>`;

/** Data tag: small mono uppercase muted label (no border). */
export const tag = (text) => html`<span class="tag">${text}</span>`;
