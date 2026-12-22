import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Closing', parameters: { layout: 'fullscreen' } };
/** Founder card + CTA panel, as on Home. */
export const FounderAndCta = { render: () => pages.home.sections.close() };
