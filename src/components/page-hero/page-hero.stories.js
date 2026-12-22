import { pageHero } from './page-hero.js';
import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Page hero', parameters: { layout: 'fullscreen' }, render: (a) => pageHero(a),
  args: { eyebrow: 'Services', title: 'Three ways to make<br><span class="hl">stuck ideas work.</span>', lede: 'Every engagement follows the same four-step method and ends with something you own.' } };
export const Default = {};
export const WithActions = { render: () => pages.contact.sections.hero() };
