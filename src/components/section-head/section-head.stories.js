import { sectionHead } from './section-head.js';
export default {
  title: 'Components/Section head', parameters: { layout: 'padded' }, render: (a) => sectionHead(a),
  args: { eyebrow: 'Selected results', title: 'Proof, not promises.', side: 'A sample of outcomes across growth, community and events.' },
};
export const WithSideNote = {};
export const TitleOnly = { args: { side: undefined } };
