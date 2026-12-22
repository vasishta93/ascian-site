import { html } from '../lib/html.js';
import { site } from '../content/site.js';
import { cases } from '../content/cases.js';
import { offers } from '../content/offers.js';
import { pageHero } from '../components/page-hero/page-hero.js';
import { section } from '../components/section/section.js';
import { sectionHead } from '../components/section-head/section-head.js';
import { serviceList } from '../components/service-row/service-row.js';
import { method } from '../components/method/method.js';
import { caseGrid } from '../components/case-card/case-card.js';
import { capabilityGrid } from '../components/capability-card/capability-card.js';
import { faq } from '../components/faq/faq.js';
import { ctaBand } from '../components/cta-band/cta-band.js';

export const meta = {
  file: 'services.html',
  active: 'services',
  title: 'Services — Ascian Solutions',
  description: 'Marketing Diagnostic, Pipeline Launch Sprint, and AI &amp; Automation Build — three structured ways Ascian Solutions turns stuck ideas into working systems.',
};

// Legacy anchor ids kept for parity; see the drift report (#diagnostic/#sprint mismatch).
const rowIds = { diagnostic: 'sprint', sprint: 'sprint2', build: 'build' };

export const sections = {
  hero: () => pageHero({
    eyebrow: 'Services', title: 'Three ways to make<br><span class="hl">stuck ideas work.</span>',
    lede: 'Every engagement follows the same four-step method and ends with something you own. Start small with a diagnostic, or commission a full build.',
  }),
  offers: () => section({ id: 'diagnostic', body: html`${sectionHead({
      eyebrow: 'Core offers', title: 'Structured, scoped, handover-ready.',
      side: 'Pricing is enquiry-only — the right scope depends on your team, your funnel and your starting point.' })}
    ${serviceList(offers.map((o) => ({ ...o, id: rowIds[o.key], cta: { label: o.cta, href: 'contact.html' } })))}` }),
  method: () => section({ id: 'method', body: html`${sectionHead({
      eyebrow: 'How we work', title: 'From tangled to tangible.',
      side: "Four steps, so you always know where we are, what you'll get, and what comes next." })}
    ${method([
      { n: '01', title: 'See the system', text: 'Map your audience, offer, activities and tools to understand how things work today.' },
      { n: '02', title: 'Find the friction', text: "Pinpoint what's holding progress back — positioning, channels, or repetitive work." },
      { n: '03', title: 'Design the path', text: 'Turn the strongest opportunities into a practical plan for growth and automation.' },
      { n: '04', title: 'Make it work', text: 'Build and launch the agreed campaigns or AI workflows in your accounts, documented.' },
    ])}` }),
  community: () => section({ id: 'community', body: html`${sectionHead({
      eyebrow: 'Practice area', title: 'Community &amp; Events.',
      side: 'Community design, activation and event-led GTM — the motion behind several of our client results.' })}
    ${caseGrid([
      { ...cases.scalix, kicker: 'Founder ecosystem', logo: { ...cases.scalix.logo, alt: 'Scalix' }, title: 'Community built for scale',
        desc: 'Audited and launched a founder community, built AI-first member communication automation, then handed it over to the team.',
        metrics: cases.scalix.metrics.slice(0, 2) },
      { ...cases.bugasura, title: 'Event-led GTM', metrics: [cases.bugasura.metrics[0], cases.bugasura.metrics[2]] },
    ])}` }),
  ai: () => section({ id: 'ai', body: html`${sectionHead({
      eyebrow: 'AI &amp; Automation', title: 'Technical depth,<br>not just prompts.',
      side: "Ascian's AI lineage goes back to 2013 — product-grade machine learning that now powers practical automation for clients." })}
    ${capabilityGrid([
      { icon: '▦', title: 'Computer Vision', text: 'Object, anomaly and emotion detection; facial recognition for image-led products.' },
      { icon: '≋', title: 'NLP', text: 'Text classification, sentiment and emotion analysis, rewriting and summarisation.' },
      { icon: '◉', title: 'Recommendation Engine', text: 'Real-time, behaviour-driven recommendations — ecommerce, content, dishes and more.' },
      { icon: '✦', title: 'Genetic Algorithm', text: 'Route, marketing and resource optimisation from messy, multi-variable data.' },
    ])}` }),
  faq: () => section({ id: 'faq', body: html`${sectionHead({
      eyebrow: 'Before we talk', title: 'Straight answers.', side: "The call, the work, and what you're committing to." })}
    ${faq([
      { q: 'What happens on the first call?', a: "A 20-minute conversation about your business, the people you're trying to reach, and what's stuck. You'll leave with a clear next step and no obligation. If we're not the right fit, we'll tell you and point you to what is." },
      { q: 'How much does it cost?', a: 'Pricing is enquiry-only, because the right scope depends on your team, your funnel and your starting point. We discuss your situation first, then shape a scope around it — written down before any work begins.' },
      { q: 'Do I need a finished plan before we talk?', a: "No. Bring the problem, your goals and anything you already know. The detailed plan comes out of the Marketing Diagnostic — that's what the first step is for." },
      { q: 'Who owns the work?', a: 'You do. We build in your accounts — your ad accounts, your tools, your automation — and hand over everything documented, so the system keeps working without us.' },
      { q: 'Why should I trust Ascian?', a: "Start with attributable work — see the <a href=\"work.html\">client results</a>. Ascian has been solving problems since 2013, from product-grade AI to the growth and community systems behind the case studies. That's a track record, not a forecast." },
    ])}` }),
  cta: () => ctaBand({
    eyebrow: 'Not sure where to start?', title: 'Start with the diagnostic.',
    lede: 'A one-week review of your marketing, audience and channels — with a 90-day plan and a clear next step. Pricing on enquiry.',
    buttons: [
      { label: 'Book a fit call', href: 'contact.html', arrow: true },
      { label: 'See the results first', href: 'work.html', variant: 'ghost' },
    ],
    email: site.email,
  }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
