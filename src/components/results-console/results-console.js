import { html } from '../../lib/html.js';

/** Before → after pairs as a vertical bar chart (static SVG; bars grow in when the panel shows). */
const shiftChart = (shifts) => {
  const W = 420, H = 200, pad = 24, gw = (W - pad * 2) / shifts.length, bw = Math.min(56, gw / 3), base = H - 30;
  return html`<p class="rconsole-chart-h">Before (dark) → after (green)</p>
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${shifts.map((s) => `${s.label}: ${s.from} before, ${s.to}${s.plus ? '+' : ''} after`).join('; ')}">
    <line x1="${pad}" x2="${W - pad}" y1="${base}" y2="${base}" class="ax"/>
    ${shifts.map((s, i) => {
      const max = Math.max(s.from, s.to) * 1.15 || 1, x = pad + i * gw + gw / 2, h0 = (s.from / max) * (H - 60), h1 = (s.to / max) * (H - 60);
      return html`<rect class="b0" x="${x - bw - 4}" y="${base - h0}" width="${bw}" height="${h0}" rx="5"/>
      <rect class="b1" x="${x + 4}" y="${base - h1}" width="${bw}" height="${h1}" rx="5"/>
      <text x="${x - bw / 2 - 4}" y="${base - h0 - 6}" text-anchor="middle">${s.from}</text>
      <text class="v" x="${x + bw / 2 + 4}" y="${base - h1 - 6}" text-anchor="middle">${s.to}${s.plus ? '+' : ''}</text>
      <text x="${x}" y="${H - 10}" text-anchor="middle">${s.label}</text>`;
    })}
  </svg>`;
};

/** Percentages as horizontal bars. */
const barChart = ({ title, rows }) => html`<p class="rconsole-chart-h">${title}</p>
  <ul class="rconsole-bars">${rows.map((r) => html`<li><span>${r.label}</span><em>${r.value}</em><i style="--w:${r.pct}%"></i></li>`)}</ul>`;

/**
 * Results console: client list (tabs) + one result panel at a time, all rendered server-side.
 * items: cases with id, title, kicker, desc, logo?, headline, metrics, and shifts | bars | note.
 */
export const resultsConsole = ({ items, label = 'Clients' }) => html`<div class="rconsole reveal" data-tabs>
  <div class="rconsole-list" role="tablist" aria-label="${label}">
    ${items.map((c, i) => html`<button role="tab" id="rc-tab-${c.id}" aria-controls="rc-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span>${c.title}</span><small>${c.headline.num}</small></button>`)}
  </div>
  ${items.map((c, i) => html`<div class="rconsole-panel${i === 0 ? ' is-on' : ''}" role="tabpanel" id="rc-${c.id}" aria-labelledby="rc-tab-${c.id}" tabindex="0"${i ? ' hidden' : ''}>
    <div class="rconsole-head"><h3>${c.title}</h3>${c.logo ? html`<img src="${c.logo.src}" alt="">` : ''}</div>
    <p class="rconsole-story">${c.kicker} · ${c.desc}</p>
    <p class="rconsole-headline"><b>${c.headline.num}</b><span>${c.headline.label}</span></p>
    <div class="rconsole-kpis">${c.metrics.map((m) => html`<div><b>${m.num}${m.small ? html` <small>${m.small}</small>` : ''}</b><span>${m.label}</span></div>`)}</div>
    <div class="rconsole-chart">${c.shifts ? shiftChart(c.shifts) : c.bars ? barChart(c.bars) : html`<p class="rconsole-chart-h">The engagement</p><p class="rconsole-note">${c.note || c.desc}</p>`}</div>
  </div>`)}
</div>`;
