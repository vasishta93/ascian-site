import { serviceCard, serviceGrid } from './service-card.js';
export default { title: 'Components/Service card', parameters: { layout: 'padded' } };
export const Single = { render: () => `<div style="max-width:380px">${serviceCard({ label: 'Playbook', title: 'Build your first MVP with AI', text: 'A practical field guide.', meta: { key: 'Status', value: 'coming soon' } })}</div>` };
// No page uses service cards since the Insights page was removed (2026-12-22). Kept for reuse.
const card = (title, value) => ({ label: 'Playbook', title, text: 'A practical field guide.', meta: { key: 'Status', value } });
export const Grid = { render: () => serviceGrid([card('Build your first MVP with AI', 'coming soon'), card('AI automation for small teams', 'coming soon')]) };
