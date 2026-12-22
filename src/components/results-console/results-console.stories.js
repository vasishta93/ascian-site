import { resultsConsole } from './results-console.js';
import { caseList } from '../../content/cases.js';
export default { title: 'Components/Results console', parameters: { layout: 'padded' } };
/** All six clients. Tabs switch panels (arrow keys work); charts grow in on switch. */
export const AllClients = { render: () => resultsConsole({ items: caseList }) };
export const BarsChart = { render: () => resultsConsole({ items: caseList.filter((c) => c.id === 'rush') }) };
export const NoteOnly = { render: () => resultsConsole({ items: caseList.filter((c) => c.id === 'scalix') }) };
