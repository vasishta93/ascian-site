// The six client results. Metrics must come from the owner. Never invent numbers.
// `homeDesc` / metric `homeLabel` are where Home's copy differs from work.html (see drift report).
export const cases = {
  letsHang: {
    kicker: 'Growth &amp; GTM · Events', label: "Let's Hang", title: "Let's Hang",
    desc: 'Built an outbound go-to-market motion for B2B user acquisition and improved event conversion on the website.',
    ai: 'audience research, email personalisation and campaign analysis.',
    metrics: [
      { num: '40%', small: '/ 9.6%', label: 'open / click rate' },
      { num: '20+', label: 'meetings per week' },
      { num: '3 → 10', label: 'events created / day' },
      { num: '$8 → $24', label: 'commission / event' },
    ],
  },
  nurrish: {
    kicker: 'Community · Fitness', logo: { src: 'assets/logo-nurrish.png', alt: 'Nurrish' }, title: 'Nurrish',
    desc: 'A 30-day launch campaign that activated the community and platform.',
    ai: 'community content, member segmentation and onboarding.',
    metrics: [
      { num: '571', label: 'users onboarded' },
      { num: '50%+', label: 'paid users @ ₹500' },
      { num: '~₹2L', label: 'revenue (30 days)', homeLabel: 'membership revenue' },
      { num: '70%', label: 'daily active users' },
    ],
  },
  radian: {
    kicker: 'Community · Health Tech', logo: { src: 'assets/logo-radian.png', alt: 'Radian Move' }, title: 'Radian Move',
    desc: 'Built the go-to-market strategy and a six-week B2B activation campaign that onboarded employees from partner organisations.',
    ai: 'organisation research, outreach and engagement analysis.',
    metrics: [
      { num: '8', label: 'organisations onboarded' },
      { num: '500+', label: 'users onboarded' },
      { num: '46%', label: 'daily active users' },
      { num: '36%', label: 'revenue increase' },
    ],
  },
  scalix: {
    kicker: 'Community · Founder ecosystem', logo: { src: 'assets/logo-scalix.png', alt: 'Scalix by LetsVenture' }, title: 'Scalix by LetsVenture',
    desc: 'Audited and launched a founder community in a 90-day engagement, built AI-first member communication automation, then handed it over to the team.',
    metrics: [
      { num: '500+', label: 'founders in community' },
      { num: '5', label: 'meetups, five cities' },
      { num: '~100', label: 'visitors / meetup' },
      { num: '10', label: 'workshops in 12 weeks' },
    ],
  },
  bugasura: {
    kicker: 'Community · SaaS', logo: { src: 'assets/logo-bugasura.png', alt: 'Bugasura' }, title: 'Bugasura',
    desc: 'Built a community and event-led go-to-market motion over six months.',
    ai: 'event planning, community content and lead follow-ups.',
    metrics: [
      { num: '7', label: 'events in six months' },
      { num: '500+', label: 'members in community' },
      { num: '0 → 25+', label: 'deals per month' },
      { num: '~150', label: 'users onboarded' },
    ],
  },
  rush: {
    kicker: 'Brand &amp; Growth · Gaming apparel', logo: { src: 'assets/logo-rushbykira.png', alt: 'Rush by Kira' }, title: 'Rush by Kira',
    desc: 'Community activation, branding, positioning and growth marketing for a gaming apparel brand.',
    ai: 'brand positioning, content ideas and campaign analysis.',
    metrics: [
      { num: '₹10.72L', label: 'total sales (+331%)' },
      { num: '504', label: 'orders (+186%)' },
      { num: '₹1,979', label: 'avg order value (+47%)' },
      { num: '79,009', label: 'website sessions' },
    ],
  },
};

/** Home variant: Home shows the label overrides. */
export const forHome = (c) => ({ ...c, metrics: c.metrics.map((m) => ({ ...m, label: m.homeLabel || m.label })) });
