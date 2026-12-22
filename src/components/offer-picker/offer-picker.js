import { html } from '../../lib/html.js';
import { button } from '../button/button.js';

/**
 * Offer picker: offers as tabs with a duration gauge on a week scale, and one spec sheet at a time.
 * offers: [{ key, title, text, duration, weeks, who, cta }]. Pricing stays enquiry-only.
 */
export const offerPicker = ({ offers, scaleWeeks = 7, href = 'contact.html' }) => html`<div class="offers reveal" data-tabs>
  <div class="offers-left">
    <div class="offers-scale" aria-hidden="true">${Array.from({ length: scaleWeeks }, (_, i) => html`<span>wk ${i + 1}</span>`)}</div>
    <div class="offers-list" role="tablist" aria-label="Ways to work with us">
      ${offers.map((o, i) => html`<button role="tab" id="of-tab-${o.key}" aria-controls="of-${o.key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
        <span class="offers-t">${o.title}</span><span class="offers-d">${o.duration}</span>
        <span class="offers-g" aria-hidden="true"><i style="width:${Math.min(100, (o.weeks / (scaleWeeks + .3)) * 100).toFixed(1)}%"></i></span>
      </button>`)}
    </div>
  </div>
  ${offers.map((o, i) => html`<div class="offers-spec${i === 0 ? ' is-on' : ''}" role="tabpanel" id="of-${o.key}" aria-labelledby="of-tab-${o.key}"${i ? ' hidden' : ''}>
    <span class="offers-spec-k">${o.duration}</span>
    <h3>${o.title}</h3>
    <p>${o.text}</p>
    <dl>
      <div><dt>Duration</dt><dd>${o.duration}</dd></div>
      <div><dt>Best for</dt><dd>${o.who}</dd></div>
      <div><dt>You keep</dt><dd>Everything we build, documented</dd></div>
      <div><dt>Pricing</dt><dd>On enquiry, scoped in writing</dd></div>
    </dl>
    ${button({ label: o.cta.replace(/\s*→$/, ''), href, arrow: true })}
  </div>`)}
</div>`;
