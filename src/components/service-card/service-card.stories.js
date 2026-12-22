import { pages } from '../../pages/index.pages.js';
import { serviceCard } from './service-card.js';
export default { title: 'Components/Service card', parameters: { layout: 'padded' } };
export const Single = { render: () => `<div style="max-width:380px">${serviceCard({ label: 'Playbook', title: 'Build your first MVP with AI', text: 'A practical field guide.', meta: { key: 'Status', value: 'coming soon' } })}</div>` };
export const Grid = { parameters: { layout: 'fullscreen' }, render: () => pages.insights.sections.resources() };
