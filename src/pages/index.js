import { html } from '../lib/html.js';
import { site } from '../content/site.js';
import { caseList } from '../content/cases.js';
import { offers } from '../content/offers.js';
import { process } from '../content/process.js';
import { hero } from '../components/hero/hero.js';
import { engagementBoard } from '../components/engagement-board/engagement-board.js';
import { trustBand } from '../components/trust-band/trust-band.js';
import { section } from '../components/section/section.js';
import { sectionHead } from '../components/section-head/section-head.js';
import { resultsConsole } from '../components/results-console/results-console.js';
import { offerPicker } from '../components/offer-picker/offer-picker.js';
import { processFlow } from '../components/process-flow/process-flow.js';
import { companyTimeline, ctaStrip } from '../components/company-timeline/company-timeline.js';
import { companyStops } from '../content/company.js';

export const meta = {
  file: 'index.html',
  active: null,
  title: 'Ascian Solutions — Stuck ideas, moving again',
  description: 'Ascian Solutions is a growth, community and AI practice. We find the friction, put the path in writing and build the system in your accounts, then hand it over.',
};

export const sections = {
  hero: () => hero({
    floor: true,
    title: 'Stuck ideas, <span class="hl">moving again</span>',
    lede: 'Growth, community and AI, run like an operation. We find the friction, put the path in writing and build the system in your accounts. Then we hand it over.',
    buttons: [
      { label: 'Book a 20-minute call', href: 'contact.html', arrow: true },
      { label: 'See the results', href: '#results', variant: 'ghost' },
    ],
    proof: [
      { n: 25, suffix: '+', label: 'communities built' }, { n: 10, suffix: '+', label: 'teams worked with' },
      { n: 6, label: 'client results' }, { n: 2013, from: 2001, label: 'founded' },
    ],
    visual: engagementBoard({
      columns: [
        { key: 'idea', title: 'Idea', when: 'day 1', output: 'Fit call' },
        { key: 'friction', title: 'Friction', when: 'week 1', output: 'Diagnostic' },
        { key: 'path', title: 'Path', when: 'week 1', output: 'Written scope' },
        { key: 'system', title: 'System', when: 'weeks 2–4', output: 'Live, handed over' },
      ],
      start: 2,
      steps: [
        { col: 'idea', week: 'day 1', text: 'Sign-ups stall after week one', state: "what's stuck", done: 1 },
        { col: 'friction', week: 'week 1', text: 'No follow-up after the first event', state: 'cause found', done: 2 },
        { col: 'path', week: 'week 1', text: '90-day plan, scope in writing', state: 'agreed', done: 3 },
        { col: 'system', week: 'week 3 of 4', text: 'Follow-up flow in your accounts', state: 'building', done: 3 },
        { col: 'system', week: 'handover', text: 'Follow-up flow, documented', state: 'live · yours', done: 4 },
      ],
    }),
  }),
  logos: () => trustBand({
    label: 'Worked with',
    logos: [
      { src: 'assets/logo-rushbykira.png', alt: 'Rush by Kira' }, { src: 'assets/logo-scalix.png', alt: 'Scalix by LetsVenture' },
      { src: 'assets/logo-bugasura.png', alt: 'Bugasura' }, { src: 'assets/logo-nurrish.png', alt: 'Nurrish' },
      { src: 'assets/logo-radian.png', alt: 'Radian Move' },
    ],
  }),
  results: () => section({ id: 'results', body: html`${sectionHead({
      eyebrow: 'Results', title: 'Pick a client. See what moved',
      side: 'Six engagements and the numbers that moved. <a class="link" href="work.html">All the case studies →</a>' })}
    ${resultsConsole({ items: caseList })}` }),
  offers: () => section({ id: 'offers', cls: 'band', body: html`${sectionHead({
      eyebrow: 'Ways to work with us', title: 'Start with a week, or build the whole thing',
      side: 'Pricing is on enquiry. Every scope is agreed in writing before work starts. <a class="link" href="services.html">Full details →</a>' })}
    ${offerPicker({ offers })}` }),
  process: () => section({ id: 'process', body: html`${sectionHead({ eyebrow: 'How it runs', title: 'From a 20-minute call to a system you own' })}
    ${processFlow({ steps: process, kicker: 'Every step lit before you take it', footnote: 'No build before a plan. <b>No plan before a conversation.</b>', aside: 'Durations from our standard offers' })}` }),
  close: () => section({ id: 'company', body: html`${companyTimeline({
      eyebrow: 'The company', title: 'A product company that became a practice',
      side: 'Ascian has been building since 2013. The systems we build for clients come from building our own.',
      stops: companyStops })}
    ${ctaStrip({
      title: "What's stuck on your side?",
      text: "Twenty minutes, free. We'll help you see the way through, and if we're not the right fit, we'll point you to who is.",
      buttons: [
        { label: 'Book a 20-minute call', href: 'contact.html', arrow: true },
        { label: 'Email us', href: `mailto:${site.email}`, variant: 'ghost' },
      ],
    })}` }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
