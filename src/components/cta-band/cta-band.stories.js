import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/CTA band', parameters: { layout: 'fullscreen' } };
export const WithLedeAndEmail = { render: () => pages.home.sections.cta() };
export const Minimal = { render: () => pages.about.sections.cta() };
