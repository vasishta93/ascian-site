import { html, attrs } from '../../lib/html.js';
import { brand } from '../../components/brand/brand.js';
import { button } from '../../components/button/button.js';
import { nav } from '../../content/site.js';

/** Site header: sticky, blurred ink bar. Brand, primary nav (active page underlined), "Book a call", mobile toggle. */
export const siteHeader = ({ active } = {}) => html`<header class="site-header">
  <div class="shell nav-inner">
    ${brand()}
    <nav class="nav-links" id="primary-nav" aria-label="Primary">
      ${nav.map((n) => html`<a${attrs({ href: n.href, class: n.key === active ? 'active' : null })}>${n.label}</a>`)}
    </nav>
    <div class="nav-cta">
      ${button({ label: 'Book a call', href: 'contact.html', variant: 'ghost', arrow: true })}
      <button class="nav-toggle" aria-expanded="false" aria-controls="primary-nav">Menu</button>
    </div>
  </div>
</header>`;
