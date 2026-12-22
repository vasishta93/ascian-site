import { faq } from './faq.js';
export default { title: 'Components/FAQ', parameters: { layout: 'padded' } };
export const Accordion = { render: () => faq([
  { q: 'What happens on the first call?', a: "A 20-minute conversation about your business and what's stuck." },
  { q: 'How much does it cost?', a: 'Pricing is enquiry-only.' },
  { q: 'Who owns the work?', a: 'You do. We build in your accounts.' },
]) };
