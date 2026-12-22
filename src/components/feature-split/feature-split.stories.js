import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Feature split', parameters: { layout: 'fullscreen' } };
export const FounderBlock = { render: () => pages.home.sections.founder() };
export const Story = { render: () => pages.about.sections.story() };
export const WithForm = { render: () => pages.contact.sections.reach() };
