import { eyebrow, tag } from './eyebrow.js';
export default { title: 'Primitives/Eyebrow & tag', parameters: { layout: 'padded' } };
export const Eyebrow = { render: (a) => eyebrow(a.text), args: { text: 'Selected results' } };
export const DataTag = { render: (a) => tag(a.text), args: { text: 'Live engagement' } };
