// Site-wide facts. Change them here, once.
export const site = {
  name: 'Ascian Solutions',
  email: 'vasishtachary@ascian.in',
  // Pending: owner to supply a new Calendly link. Used on contact.html only.
  calendly: 'https://calendly.com/vasishta-farmtocups/discovery-call-with-vc',
  linkedinCompany: 'https://www.linkedin.com/company/ascian-solutions',
  linkedinFounder: 'https://www.linkedin.com/in/vasishtachary/',
  tagline: 'We turn stuck ideas into working systems — growth, community and practical AI for founders and teams.',
  year: 2026,
};

export const nav = [
  { key: 'services', label: 'Services', href: 'services.html' },
  { key: 'work', label: 'Work', href: 'work.html' },
  { key: 'about', label: 'About', href: 'about.html' },
  { key: 'insights', label: 'Insights', href: 'insights.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
];

export const footerColumns = [
  { title: 'Company', links: [
    { label: 'Services', href: 'services.html' }, { label: 'Work', href: 'work.html' },
    { label: 'About', href: 'about.html' }, { label: 'Contact', href: 'contact.html' } ] },
  { title: 'Resources', links: [
    { label: 'Insights', href: 'insights.html' }, { label: 'AI MVP playbook', href: 'insights.html' },
    { label: 'AI automation', href: 'insights.html' } ] },
  { title: 'Connect', links: [
    { label: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', href: site.linkedinCompany, rel: 'noopener' },
    { label: 'Vasishta on LinkedIn', href: site.linkedinFounder, rel: 'noopener' } ] },
];
