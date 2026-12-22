import { pages } from '../../pages/index.pages.js';
import { engagementBoard } from './engagement-board.js';
export default { title: 'Components/Engagement board', parameters: { layout: 'padded' } };
/** As used in the Home hero: one card walks Idea → Friction → Path → System every 2.8s; rail and outputs follow. */
export const InHero = { render: () => pages.home.sections.hero(), parameters: { layout: 'fullscreen' } };
const columns = [
  { key: 'idea', title: 'Idea', when: 'day 1', output: 'Fit call' }, { key: 'friction', title: 'Friction', when: 'week 1', output: 'Diagnostic' },
  { key: 'path', title: 'Path', when: 'week 1', output: 'Written scope' }, { key: 'system', title: 'System', when: 'weeks 2–4', output: 'Live, handed over' },
];
const steps = [
  { col: 'idea', week: 'day 1', text: 'Sign-ups stall after week one', state: "what's stuck", done: 1 },
  { col: 'system', week: 'handover', text: 'Follow-up flow, documented', state: 'live · yours', done: 4 },
];
/** Still frames: the first and the last step. */
export const FirstStep = { render: () => `<div style="max-width:640px">${engagementBoard({ columns, steps: [steps[0]] })}</div>` };
export const Handover = { render: () => `<div style="max-width:640px">${engagementBoard({ columns, steps: [steps[1]] })}</div>` };
