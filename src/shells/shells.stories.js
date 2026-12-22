import { siteHeader } from './site-header/site-header.js';
import { siteFooter } from './site-footer/site-footer.js';
import { pageFrame } from './page/page.js';
export default { title: 'Shells', parameters: { layout: 'fullscreen' } };
export const Header = { render: () => siteHeader({ active: 'work' }) };
export const HeaderMobile = { render: () => siteHeader({ active: 'work' }), globals: { viewport: { value: 'mobile' } } };
export const Footer = { render: () => siteFooter() };
export const EmptyPageFrame = { render: () => pageFrame({ active: null, main: '<section class="section"><div class="shell"><p class="lede">Page content goes here.</p></div></section>' }) };
