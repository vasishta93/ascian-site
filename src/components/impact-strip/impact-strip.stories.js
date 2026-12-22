import { impactStrip } from './impact-strip.js';
export default { title: 'Components/Impact strip', parameters: { layout: 'padded' } };
export const Default = { render: () => impactStrip([
  { num: '₹10.7L', label: 'Largest client sales result' }, { num: '500+', label: 'Members per community' },
  { num: '0 → 25+', label: 'Deals / month (one client)' }, { num: '571', label: 'Users in a 30-day launch' }]) };
