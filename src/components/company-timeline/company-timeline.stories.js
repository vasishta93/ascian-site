import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Company timeline', parameters: { layout: 'fullscreen' } };
/** Home close: the company's arc, then the ask as a strip. */
export const HomeClose = { render: () => pages.home.sections.close() };
/** About story: the same arc with the client logos. */
export const AboutStory = { render: () => pages.about.sections.story() };
