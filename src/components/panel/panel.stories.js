import { panel } from './panel.js';
export default { title: 'Primitives/Panel', parameters: { layout: 'padded' } };
export const Default = { render: () => `<div style="max-width:420px">${panel({ body: '<h3>Panel</h3><p style="color:var(--muted)">Corner tick, hairline border, hover lift.</p>' })}</div>` };
