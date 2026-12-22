// Cascade order for /styles.css. Foundations first, then components, motion last.
// Adding a component? Append its CSS here (and it appears in Storybook via src/styles/index.css).
export const cssOrder = [
  'styles/tokens', 'styles/base', 'styles/layout', 'styles/typography',
  'components/button/button', 'shells/site-header/site-header', 'components/brand/brand',
  'components/hero/hero', 'components/impact-strip/impact-strip',
  'components/section-head/section-head', 'components/panel/panel', 'components/practice-card/practice-card',
  'components/case-card/case-card', 'components/service-card/service-card', 'components/method/method',
  'components/capability-card/capability-card', 'components/feature-split/feature-split',
  'components/logo-wall/logo-wall', 'components/cta-band/cta-band', 'shells/site-footer/site-footer',
  'components/page-hero/page-hero', 'components/hero-visual/hero-visual', 'components/tag-chip/tag-chip',
  'components/trust-band/trust-band', 'components/service-row/service-row', 'components/steps/steps',
  'components/values/values', 'components/testimonial/testimonial', 'components/faq/faq', 'components/contact-form/contact-form',
  'components/engagement-board/engagement-board', 'components/results-console/results-console',
  'components/offer-picker/offer-picker', 'components/process-flow/process-flow', 'components/company-timeline/company-timeline', 'components/lighthouse/lighthouse',
  'styles/motion',
];
