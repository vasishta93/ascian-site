import { html } from '../lib/html.js';
import { site } from '../content/site.js';
import { pageHero } from '../components/page-hero/page-hero.js';
import { section } from '../components/section/section.js';
import { featureSplit, featureCopy } from '../components/feature-split/feature-split.js';
import { contactForm } from '../components/contact-form/contact-form.js';

export const meta = {
  file: 'contact.html',
  active: 'contact',
  title: 'Contact — Ascian Solutions',
  description: 'Book a 20-minute fit call with Ascian Solutions, or reach us by email.',
};

export const sections = {
  hero: () => pageHero({
    eyebrow: 'Contact', title: "Let's talk.",
    lede: "Have a marketing challenge or an idea for AI and automation? Book a 20-minute call — if we're not the right fit, we'll point you to what is.",
    buttons: [
      { label: 'Book a 20-minute fit call', href: site.calendly, rel: 'noopener', arrow: true },
      { label: 'Email us', href: `mailto:${site.email}`, variant: 'ghost' },
    ],
  }),
  reach: () => section({ body: featureSplit({
    left: featureCopy({ eyebrow: 'Reach us', title: 'A human reads<br>every message.', body: html`
      <p style="color:var(--muted);"><a href="mailto:${site.email}" style="color:var(--accent)">${site.email}</a></p>
      <p style="color:var(--muted); margin-top:8px;">LinkedIn — <a href="${site.linkedinCompany}" rel="noopener" style="color:var(--accent)">Ascian Solutions</a> · <a href="${site.linkedinFounder}" rel="noopener" style="color:var(--accent)">Vasishta Chary</a></p>` }),
    right: contactForm(),
  }) }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
