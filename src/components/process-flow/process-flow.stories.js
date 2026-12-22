import { processFlow } from './process-flow.js';
import { process } from '../../content/process.js';
export default { title: 'Components/Process flow', parameters: { layout: 'padded' } };
export const Default = { render: () => processFlow({ steps: process, footnote: 'No build before a plan. <b>No plan before a conversation.</b>', aside: 'Durations from our standard offers' }) };
