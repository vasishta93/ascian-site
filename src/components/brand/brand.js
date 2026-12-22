import { html } from '../../lib/html.js';

/**
 * Brand lockup: the Ascian emblem (ring and returning arrow) + "ASCIAN SOLUTIONS", as on the company's original site.
 * assets/ascian-mark.svg is the on-dark version; assets/ascian-mark-color.svg keeps the original colours for light backgrounds.
 */
export const brand = () => html`<a class="brand" href="index.html" aria-label="Ascian Solutions — home">
  <img class="brand-mark" src="assets/ascian-mark.svg" alt="" width="34" height="34">
  <span class="brand-text">Ascian<span> Solutions</span></span>
</a>`;
