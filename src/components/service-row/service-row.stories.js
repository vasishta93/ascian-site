import { serviceRow, serviceList } from './service-row.js';
import { offers } from '../../content/offers.js';
export default { title: 'Components/Service row', parameters: { layout: 'padded' } };
export const LinkedRow = { render: () => serviceRow({ ...offers[0], href: 'services.html#diagnostic', ctaText: '1 week →' }) };
export const RowWithCta = { render: () => serviceRow({ ...offers[1], cta: { label: offers[1].cta, href: 'contact.html' } }) };
export const List = { render: () => serviceList(offers.map((o) => ({ ...o, note: null, href: '#', ctaText: `${o.duration} →` }))) };
