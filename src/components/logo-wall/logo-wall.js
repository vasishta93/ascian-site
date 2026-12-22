import { html } from '../../lib/html.js';

/** Logo wall: wrapping row of text chips naming clients and communities. */
export const logoWall = (names) => html`<div class="wall reveal">
  ${names.map((n) => html`<span class="chip">${n}</span>`)}
</div>`;
