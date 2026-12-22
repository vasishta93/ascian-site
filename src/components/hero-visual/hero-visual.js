import { html, attrs } from '../../lib/html.js';
import { tag } from '../eyebrow/eyebrow.js';

/**
 * Hero visual ("Live engagement" card): static status dot, numbered pipeline, 2×2 proof grid.
 * step.status: 'done' | 'now' | undefined (upcoming).
 */
export const heroVisual = ({ label, ariaLabel, steps, proof }) => html`<aside class="hero-visual" aria-label="${ariaLabel}">
  <div class="hv-head">
    ${tag(label)}
    <span class="hv-dot" aria-hidden="true"></span>
  </div>
  <ol class="hv-track">
    ${steps.map((s) => html`<li${attrs({ class: s.status })}><span class="hv-n">${s.n}</span><div><b>${s.title}</b><small>${s.text}</small></div><span class="hv-state">${s.state}</span></li>`)}
  </ol>
  <div class="hv-proof joined">
    ${proof.map((p) => html`<div><b>${p.num}</b><span>${p.label}</span></div>`)}
  </div>
</aside>`;
