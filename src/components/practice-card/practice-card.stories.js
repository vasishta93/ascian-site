import { practiceCard, practiceGrid } from './practice-card.js';
const growth = { idx: '01', chip: 'Growth', title: 'Marketing &amp; Growth', href: 'services.html#growth', text: 'Go-to-market strategy, positioning, demand and outbound pipeline that turns a clear idea into a real market.' };
export default { title: 'Components/Practice card', parameters: { layout: 'padded' } };
export const Single = { render: () => `<div style="max-width:400px">${practiceCard(growth)}</div>` };
export const Grid = { render: () => practiceGrid([growth, { ...growth, idx: '02', chip: 'Community', title: 'Community &amp; Events' }, { ...growth, idx: '03', chip: 'Automation', title: 'AI &amp; Automation' }]) };
