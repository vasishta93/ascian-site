import { section } from './section.js';
import { sectionHead } from '../section-head/section-head.js';
export default { title: 'Primitives/Section', parameters: { layout: 'fullscreen' } };
const body = sectionHead({ eyebrow: 'Eyebrow', title: 'Section rhythm and shell width.', side: 'Default sections use clamp(72px, 10vw, 140px) vertical padding.' });
export const Default = { render: () => section({ body }) };
export const Tight = { render: () => section({ size: 'tight', body }) };
