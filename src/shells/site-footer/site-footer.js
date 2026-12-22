import { html, attrs } from '../../lib/html.js';
import { brand } from '../../components/brand/brand.js';
import { site, footerColumns } from '../../content/site.js';

/** Site footer: brand + tagline, Company / Resources / Connect columns, base line with "Led by Vasishta Chary". */
export const siteFooter = () => html`<footer class="site-footer">
  <div class="shell">
    <div class="footer-grid">
      <div class="footer-brand">
        ${brand()}
        <p>${site.tagline}</p>
      </div>
      ${footerColumns.map((c) => html`<div class="footer-col">
        <h2>${c.title}</h2>
        ${c.links.map((l) => html`<a${attrs({ href: l.href, rel: l.rel })}>${l.label}</a>`)}
      </div>`)}
    </div>
    <div class="footer-base">
      <span>© ${site.year} Ascian Solutions · Solving problems since 2013</span>
      <span class="led">Led by Vasishta Chary</span>
    </div>
  </div>
</footer>`;
