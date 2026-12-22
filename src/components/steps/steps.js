import { html } from '../../lib/html.js';

/** Engagement steps: 3 joined cells with number, flag (duration), title, text and bullet list. */
export const steps = (items) => html`<div class="steps joined reveal">
  ${items.map((s) => html`<div class="step">
    <span class="n">${s.n}</span>
    <span class="flag">${s.flag}</span>
    <h3>${s.title}</h3>
    <p>${s.text}</p>
    <ul>${s.bullets.map((b) => html`<li>${b}</li>`)}</ul>
  </div>`)}
</div>`;
