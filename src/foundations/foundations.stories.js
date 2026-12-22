export default { title: 'Foundations', parameters: { layout: 'padded' } };

const colors = [
  ['--bg', 'Ink background'], ['--bg-2', 'Inset / cell background'], ['--panel', 'Panel'], ['--panel-2', 'Panel hover'],
  ['--fg', 'Text'], ['--muted', 'Muted text'], ['--muted-2', 'Faint text / labels'],
  ['--line', 'Hairline'], ['--line-soft', 'Soft hairline'], ['--accent', 'Accent: electric lime (the only accent)'],
  ['--accent-dim', 'Accent dim'], ['--accent-ink', 'Text on accent'],
];
const sw = ([v, label]) => `<div style="display:flex;gap:14px;align-items:center;margin:0 0 10px">
  <span style="width:56px;height:40px;border-radius:var(--radius);border:1px solid var(--line);background:var(${v})"></span>
  <span><code style="font-family:var(--font-mono);font-size:12px;color:var(--fg)">${v}</code><br><span style="color:var(--muted);font-size:13px">${label}</span></span></div>`;

export const Color = { render: () => `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,320px));gap:8px 40px">${colors.map(sw).join('')}</div>` };

export const Type = { render: () => `
  <span class="eyebrow">Eyebrow · JetBrains Mono 12 / .22em</span>
  <h1 class="display-xl" style="margin:18px 0">Display XL · Space Grotesk</h1>
  <h2 class="display-l" style="margin:0 0 14px">Display L · section titles</h2>
  <h2 class="display-m" style="margin:0 0 14px">Display M · split-block titles</h2>
  <p class="lede" style="margin-bottom:14px">Lede · Inter, muted, max 58ch. We find the friction, design the path and build the system.</p>
  <p style="margin-bottom:14px">Body · Inter 16 / 1.6.</p>
  <span class="tag">Data tag · mono 11 / .18em</span> &nbsp; <span class="tag-chip">Tag chip</span> &nbsp; <span class="hl">Highlight</span>` };

export const Motifs = { render: () => `
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px">
    <div class="panel"><span class="tag">Corner-tick panel</span><p style="color:var(--muted);margin-top:12px">Lime tick top-left, hover lift −4px.</p></div>
    <div class="panel"><span class="tag">Numbered item</span><div style="font-family:var(--font-display);font-size:30px;font-weight:700;color:var(--accent);margin-top:8px">01</div></div>
    <div class="panel"><span class="tag">Big metric numeral</span><div style="font-family:var(--font-display);font-size:48px;font-weight:700;color:var(--accent);letter-spacing:-.03em;line-height:1;margin-top:8px">25+</div></div>
    <div style="border:1px dashed var(--line);border-radius:var(--radius);padding:28px;color:var(--muted-2);font-family:var(--font-mono);font-size:13px;text-align:center">Dashed placeholder · missing content</div>
  </div>` };
