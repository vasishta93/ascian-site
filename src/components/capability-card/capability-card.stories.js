import { capabilityCard } from './capability-card.js';
import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Capability card', parameters: { layout: 'padded' } };
export const Single = { render: () => `<div style="max-width:300px">${capabilityCard({ icon: '≋', title: 'NLP', text: 'Text classification, sentiment and emotion analysis, rewriting and summarisation.' })}</div>` };
export const Grid = { parameters: { layout: 'fullscreen' }, render: () => pages.services.sections.ai() };
