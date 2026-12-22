// Registry of every page. The build and the page stories both read this list.
import * as home from './index.js';
import * as services from './services.js';
import * as work from './work.js';
import * as about from './about.js';
import * as insights from './insights.js';
import * as contact from './contact.js';

export const pages = { home, services, work, about, insights, contact };
