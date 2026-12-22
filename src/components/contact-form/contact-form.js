import { html } from '../../lib/html.js';

/** Enquiry form (name, email, message). Not wired yet: submission is disabled until the final build. */
export const contactForm = () => html`<div class="panel reveal" style="padding:28px;">
  <form action="#" method="post" onsubmit="return false;">
    <label style="font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);">Name</label>
    <input type="text" name="name" required style="width:100%;margin:8px 0 20px;background:var(--bg-2);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;color:var(--fg);font-family:var(--font-body);font-size:15px;">
    <label style="font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);">Email</label>
    <input type="email" name="email" required style="width:100%;margin:8px 0 20px;background:var(--bg-2);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;color:var(--fg);font-family:var(--font-body);font-size:15px;">
    <label style="font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);">Message</label>
    <textarea name="message" rows="4" required style="width:100%;margin:8px 0 20px;background:var(--bg-2);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;color:var(--fg);font-family:var(--font-body);font-size:15px;resize:vertical;"></textarea>
    <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center;">Send message <span class="arr">→</span></button>
    <p style="color:var(--muted-2);font-family:var(--font-mono);font-size:11px;margin-top:14px;text-align:center;">Form wiring comes in the final build.</p>
  </form>
</div>`;
