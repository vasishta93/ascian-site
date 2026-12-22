import { html } from '../../lib/html.js';

/**
 * Enquiry form (name, email, message). Not wired yet: submission is disabled until the final build.
 * `id` prefixes the field ids that the labels point at (change it if two forms share a page).
 */
export const contactForm = ({ id = 'contact' } = {}) => html`<div class="panel contact-form reveal">
  <form action="#" method="post" onsubmit="return false;">
    <label for="${id}-name">Name</label>
    <input type="text" id="${id}-name" name="name" autocomplete="name" required>
    <label for="${id}-email">Email</label>
    <input type="email" id="${id}-email" name="email" autocomplete="email" required>
    <label for="${id}-message">Message</label>
    <textarea id="${id}-message" name="message" rows="4" required></textarea>
    <button class="btn btn-primary" type="submit">Send message <span class="arr">→</span></button>
    <p class="form-note">Form wiring comes in the final build.</p>
  </form>
</div>`;
