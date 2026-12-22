import { lighthouse } from './lighthouse.js';
export default { title: 'Components/Lighthouse', parameters: { layout: 'padded' } };
/** The brand motif. Appears in the process kicker and the Home CTA strip. */
export const Small = { render: () => `<div style="width:14px;height:28px">${lighthouse()}</div>` };
export const WithBeam = { render: () => `<div style="position:relative;overflow:hidden;width:360px;height:220px;border-radius:18px;background:var(--bg-2);--lh-x:60px;--lh-y:calc(100% - 77px)">${lighthouse({ beam: true })}<div style="position:absolute;left:37px;bottom:0;width:46px;height:92px">${lighthouse()}</div></div>` };
