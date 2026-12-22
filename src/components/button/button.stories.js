import { button, actions } from './button.js';

export default {
  title: 'Primitives/Button',
  parameters: { layout: 'padded' },
  render: (args) => button(args),
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'ghost'] } },
  args: { label: 'Book a 20-minute fit call', href: 'contact.html', variant: 'primary', arrow: true },
};
export const Primary = {};
export const Ghost = { args: { label: 'See client results', variant: 'ghost', arrow: false } };
export const AsButtonElement = { args: { href: undefined, label: 'Send message', type: 'submit' } };
export const ActionsRow = {
  render: () => actions([
    { label: 'Book a 20-minute fit call', href: 'contact.html', arrow: true },
    { label: 'See client results', href: 'work.html', variant: 'ghost' },
  ]),
};
export const ActionsCentered = {
  render: () => actions([
    { label: 'Book a fit call', href: 'contact.html', arrow: true },
    { label: 'Email us', href: 'mailto:vasishtachary@ascian.in', variant: 'ghost' },
  ], { align: 'center' }),
};
