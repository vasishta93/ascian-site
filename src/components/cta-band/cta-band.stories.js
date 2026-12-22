import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/CTA band', parameters: { layout: 'fullscreen' } };
export const AboutCta = { render: () => pages.about.sections.cta() };
export const Minimal = { render: () => pages.about.sections.cta() };
