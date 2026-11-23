<script setup lang="ts">
import { contact, images, whatsappLink } from '../data/site'
import { vReveal } from '../directives/reveal'

const year = new Date().getFullYear()
</script>

<template>
  <section id="contact" class="contact">
    <div class="container contact-grid">
      <div class="contact-body">
        <span v-reveal class="eyebrow">Let’s talk</span>
        <h2 v-reveal="100" class="contact-title">
          Ready to hand off<br /><em>the busywork?</em>
        </h2>
        <p v-reveal="200" class="lede">
          Send me one message about what takes your time. I’ll reply within 24 hours.
        </p>
        <div v-reveal="300" class="contact-actions">
          <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn btn-primary">
            <UIcon name="i-lucide-message-circle" />
            Chat on WhatsApp
          </a>
          <a :href="`mailto:${contact.email}`" class="btn btn-light">
            <UIcon name="i-lucide-mail" />
            Send an email
          </a>
        </div>
        <ul v-reveal="400" class="contact-list">
          <li><UIcon name="i-lucide-phone" /> {{ contact.whatsappDisplay }}</li>
          <li><UIcon name="i-lucide-mail" /> {{ contact.email }}</li>
        </ul>
      </div>

      <figure v-reveal="150" class="contact-photo">
        <img
          :src="images.seated"
          alt="Happy Gultom sitting and smiling in a white blazer"
          width="854"
          height="1280"
          loading="lazy"
        />
      </figure>
    </div>

    <footer class="footer">
      <div class="container footer-inner">
        <img :src="images.logo" alt="Work With Happy" width="250" height="136" class="footer-logo" />
        <p>© {{ year }} Work With Happy · Happy Gultom. Made with five-star care in Indonesia.</p>
        <a :href="contact.linkedin" target="_blank" rel="noopener" class="footer-link">
          <UIcon name="i-lucide-linkedin" /> LinkedIn
        </a>
      </div>
    </footer>
  </section>
</template>

<style scoped>
.contact {
  background: var(--color-dark-mauve);
  color: var(--color-cream);
  padding-top: var(--space-section);
}
.contact .eyebrow, .contact .lede { color: rgba(255, 248, 240, 0.75); }
.contact-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 6rem;
  align-items: center;
}
.contact-title {
  margin-top: 1.5rem;
  font-size: 3.5em;
  color: var(--color-cream);
}
.contact-title em { font-style: italic; color: var(--color-dusty-pink); }
.contact .lede { margin-top: 1.75rem; }
.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 3.5rem;
}
.btn-light {
  background: transparent;
  color: var(--color-cream);
  border-color: rgba(255, 248, 240, 0.5);
}
.btn-light:hover { background: var(--color-cream); color: var(--color-dark-mauve); }
.contact-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  margin: 2.5rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.9em;
  color: rgba(255, 248, 240, 0.75);
}
.contact-list li { display: inline-flex; align-items: center; gap: 0.5rem; }

.contact-photo {
  margin: 0;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  overflow: hidden;
  aspect-ratio: 3 / 4;
  align-self: end;
}
.contact-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }

.footer {
  border-top: 0.0625rem solid rgba(255, 248, 240, 0.15);
  padding-block: 2.5rem;
}
.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  font-size: 0.8em;
  color: rgba(255, 248, 240, 0.65);
}
.footer-logo {
  height: 3.75rem;
  width: auto;
  padding: 0.25rem 0.75rem;
  background: var(--color-cream);
  border-radius: 0.5rem;
}
.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
  transition: color 0.3s var(--ease);
}
.footer-link:hover { color: var(--color-dusty-pink); }

@media (max-width: 64rem) {
  .contact-title { font-size: 2.8em; }
}
@media (max-width: 48rem) {
  .contact-grid { grid-template-columns: 1fr; gap: 4rem; }
  .contact-photo { max-width: 20rem; }
  .footer-inner { flex-direction: column; text-align: center; }
}
@media (max-width: 40rem) {
  .contact-title { font-size: 2.2em; }
}
</style>
