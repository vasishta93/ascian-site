import { html } from '../../lib/html.js';

/** Brand lockup: 2×2 lime monogram + "Ascian / SOLUTIONS". Placeholder until the real logo file arrives. */
export const brand = () => html`<a class="brand" href="index.html" aria-label="Ascian Solutions — home">
  <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
  <span class="brand-text">Ascian<small>SOLUTIONS</small></span>
</a>`;
