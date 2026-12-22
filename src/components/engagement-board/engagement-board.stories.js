import { pages } from '../../pages/index.pages.js';
import { engagementBoard } from './engagement-board.js';
export default { title: 'Components/Engagement board', parameters: { layout: 'padded' } };
/** As used in the Home hero. The plan card steps Path → System → handed over every 2.6s. */
export const InHero = { render: () => pages.home.sections.hero() , parameters: { layout: 'fullscreen' } };
export const Flat = { render: () => `<div style="max-width:640px">${engagementBoard({
  week: 'week 1 of 4',
  columns: [{ key: 'idea', title: 'Idea', cards: [{ text: 'Stuck on audience, offer or channel', state: 'mapped', hot: true }] }, { key: 'friction', title: 'Friction', cards: [] }, { key: 'path', title: 'Path', cards: [] }, { key: 'system', title: 'System', cards: [] }],
  stats: [{ n: 25, suffix: '+', label: 'communities built' }, { n: 10, suffix: '+', label: 'teams worked with' }, { n: 6, label: 'client results' }, { n: 2013, from: 2001, label: 'solving problems since' }],
})}</div>` };
