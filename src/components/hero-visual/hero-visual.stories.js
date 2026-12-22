import { heroVisual } from './hero-visual.js';
export default {
  title: 'Components/Hero visual', parameters: { layout: 'padded' },
  render: (a) => `<div style="max-width:480px">${heroVisual(a)}</div>`,
  args: {
    label: 'Live engagement', ariaLabel: 'How Ascian moves an idea forward',
    steps: [
      { n: '01', title: 'Idea', text: 'Stuck on audience, offer or channel', state: 'Mapped', status: 'done' },
      { n: '02', title: 'Friction', text: 'What is holding progress back', state: 'Found', status: 'done' },
      { n: '03', title: 'Path', text: '90-day plan, scope in writing', state: 'In progress', status: 'now' },
      { n: '04', title: 'System', text: 'Built in your accounts, handed over', state: 'Next' },
    ],
    proof: [{ num: '25+', label: 'Communities built' }, { num: '10+', label: 'Teams worked with' }, { num: '6', label: 'Client results' }, { num: '2013', label: 'Solving problems since' }],
  },
};
export const Default = {};
