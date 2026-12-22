import { contactForm } from './contact-form.js';
export default { title: 'Components/Contact form', parameters: { layout: 'padded' } };
export const Default = { render: () => `<div style="max-width:520px">${contactForm()}</div>` };
