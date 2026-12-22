import { caseCard, caseGrid } from './case-card.js';
import { cases } from '../../content/cases.js';
export default { title: 'Components/Case card', parameters: { layout: 'padded' } };
export const WithLogo = { render: () => `<div style="max-width:600px">${caseCard(cases.nurrish)}</div>` };
export const WithTextTag = { render: () => `<div style="max-width:600px">${caseCard(cases.letsHang)}</div>` };
export const WithAiClause = { render: () => `<div style="max-width:600px">${caseCard({ ...cases.rush, showAi: true })}</div>` };
export const TwoMetrics = { render: () => `<div style="max-width:600px">${caseCard({ ...cases.bugasura, metrics: cases.bugasura.metrics.slice(0, 2) })}</div>` };
export const AllSix = { render: () => caseGrid(Object.values(cases), { showAi: true }) };
