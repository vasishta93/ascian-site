import { pages } from '../../pages/index.pages.js';
import { featureSplit, featureCopy, featureFigure } from './feature-split.js';
export default { title: 'Components/Feature split', parameters: { layout: 'fullscreen' } };
export const WithForm = { render: () => pages.contact.sections.reach() };
/** Copy beside a picture (no page uses this variant since About moved to the company timeline). */
export const WithFigure = { render: () => `<section class="section"><div class="shell">${featureSplit({
  left: featureCopy({ eyebrow: 'Example', title: 'Copy beside a picture', body: '<p>Short supporting paragraph.</p>' }),
  right: featureFigure({ src: 'assets/logo-nurrish.png', alt: 'Nurrish logo', caption: 'Caption' }),
})}</div></section>` };
