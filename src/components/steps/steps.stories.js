import { steps } from './steps.js';
export default { title: 'Components/Steps', parameters: { layout: 'padded' } };
// Not used on a page since the Home redesign (process-flow replaced it). Kept for reuse.
export const ThreeSteps = { render: () => steps([
  { n: '01', flag: 'Free · 20 min', title: 'Discovery call', text: 'A short conversation to find the right path for your idea before you commit anything.', bullets: ['Honest fit check', "What's stuck, and why"] },
  { n: '02', flag: '1 week', title: 'Diagnostic &amp; scope', text: "A written plan before any build.", bullets: ['90-day plan &amp; priorities'] },
  { n: '03', flag: '3 weeks +', title: 'Build &amp; handover', text: 'We build the agreed system in your accounts.', bullets: ['Documented, and you own it'] },
]) };
