import { testimonial } from './testimonial.js';
export default { title: 'Components/Testimonial', parameters: { layout: 'padded' }, render: (a) => `<div style="max-width:560px">${testimonial(a)}</div>`,
  args: { quote: 'Testimonial coming soon — a real client quote will appear here.', name: 'Client name', role: 'Founder · Company' } };
export const Placeholder = {};
