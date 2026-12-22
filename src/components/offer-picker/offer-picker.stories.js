import { offerPicker } from './offer-picker.js';
import { offers } from '../../content/offers.js';
export default { title: 'Components/Offer picker', parameters: { layout: 'padded' } };
/** The three offers on a week scale; the spec sheet keeps pricing enquiry-only. */
export const Default = { render: () => offerPicker({ offers }) };
