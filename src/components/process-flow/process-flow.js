import { html } from '../../lib/html.js';
import { lighthouse } from '../lighthouse/lighthouse.js';

const icons = {
  call: '<path d="M4 5h16v10H8l-4 4z"/>',
  plan: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 11h6M9 15h6"/>',
  build: '<path d="M4 20h16"/><path d="M6 16l4-4 3 3 5-6"/>',
  keep: '<path d="M7 11V8a5 5 0 0110 0v3"/><rect x="5" y="11" width="14" height="10" rx="2"/>',
};

/**
 * Process flow: the engagement as an infographic. Icon nodes on a line that fills when revealed,
 * with a pulse of light that runs along it, like a beam. kicker: optional line beside a small lighthouse. steps: [{ icon, when, title, text, items }].
 */
export const processFlow = ({ steps, footnote, aside, kicker }) => html`<div class="pflow reveal">
  ${kicker ? html`<p class="pflow-kicker">${lighthouse()}${kicker}</p>` : ''}
  <ol class="pflow-lanes">
    ${steps.map((s, i) => html`<li class="pflow-node" style="--i:${i}">
      <span class="pflow-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[s.icon] || ''}</svg></span>
      <span class="pflow-when">${s.when}</span>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <ul>${s.items.map((x) => html`<li>${x}</li>`)}</ul>
    </li>`)}
    <li class="pflow-runner" aria-hidden="true"></li>
  </ol>
  ${footnote ? html`<div class="pflow-foot"><span>${footnote}</span>${aside ? html`<span class="pflow-aside">${aside}</span>` : ''}</div>` : ''}
</div>`;
