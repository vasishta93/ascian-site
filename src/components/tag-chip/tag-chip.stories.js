import { tagChip } from './tag-chip.js';
export default { title: 'Primitives/Tag chip', parameters: { layout: 'padded' }, render: (a) => tagChip(a.text), args: { text: 'Growth' } };
export const Default = {};
export const Set = { render: () => ['Foundation', 'Growth', 'Operations', 'Community', 'Automation'].map(tagChip).join(' ') };
