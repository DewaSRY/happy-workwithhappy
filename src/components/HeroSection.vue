<script setup lang="ts">
import { images, stats, whatsappLink } from '../data/site'
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow hero-in" style="--d: 0ms">Virtual Assistant · Indonesia</span>
        <h1 class="hero-title hero-in" style="--d: 100ms">
          Hand off the busywork.
          <em>Keep your best hours.</em>
        </h1>
        <p class="hero-text hero-in" style="--d: 200ms">
          I’m Happy. I look after your inbox, calendar, bookings and all the small tasks
          that fill your day — so you can focus on the work that grows your business.
        </p>
        <div class="hero-actions hero-in" style="--d: 300ms">
          <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn btn-dark">
            <UIcon name="i-lucide-message-circle" />
            Chat on WhatsApp
          </a>
          <a href="#services" class="btn btn-ghost">See what I do</a>
        </div>
        <ul class="hero-trust hero-in" style="--d: 400ms">
          <li><UIcon name="i-lucide-check" /> Free first call</li>
          <li><UIcon name="i-lucide-check" /> Reply within 24 hours</li>
          <li><UIcon name="i-lucide-check" /> English & Indonesian</li>
        </ul>
      </div>

      <div class="hero-visual">
        <div class="hero-photo">
          <img
            :src="images.hero"
            alt="Happy Gultom smiling in a white blazer in a hotel lobby"
            width="888"
            height="950"
            fetchpriority="high"
          />
        </div>

        <!-- Small "done" notes: show the result, not the promise -->
        <div class="note note-1" aria-hidden="true">
          <span class="note-icon"><UIcon name="i-lucide-inbox" /></span>
          <div>
            <strong>Inbox: 0 unread</strong>
            <small>47 sorted · 3 flagged for you</small>
          </div>
        </div>
        <div class="note note-2" aria-hidden="true">
          <span class="note-icon"><UIcon name="i-lucide-calendar-check" /></span>
          <div>
            <strong>Meeting moved</strong>
            <small>Thu, 10:00 · invite sent</small>
          </div>
        </div>
        <div class="note note-3" aria-hidden="true">
          <span class="note-icon"><UIcon name="i-lucide-plane" /></span>
          <div>
            <strong>Flight booked</strong>
            <small>Jakarta → Singapore</small>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <dl class="stats">
        <div v-for="stat in stats" :key="stat.label" class="stat">
          <dt>{{ stat.value }}</dt>
          <dd>{{ stat.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: 11rem;
  padding-bottom: 6rem;
  min-height: min(100vh, 62rem);
  background:
    radial-gradient(60rem 40rem at 85% 10%, var(--color-blush-pink), transparent 60%),
    var(--color-cream);
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 6rem;
  align-items: center;
}

.hero-title {
  margin-top: 2rem;
  font-size: 4em;
  letter-spacing: -0.01em;
}
.hero-title em {
  display: block;
  font-style: italic;
  color: #9A6A74;
}
.hero-text {
  margin-top: 2.5rem;
  max-width: 32rem;
  font-size: 1.125em;
  color: var(--color-text-secondary);
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 3.5rem;
}
.hero-trust {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin: 2.5rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.875em;
  color: var(--color-text-secondary);
}
.hero-trust li { display: inline-flex; align-items: center; gap: 0.4rem; }
.hero-trust :deep(svg), .hero-trust .iconify { color: #B9848C; }

/* Photo + floating notes */
.hero-visual { position: relative; }
.hero-photo {
  border-radius: 12rem 12rem var(--radius-lg) var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background: var(--color-rose);
  animation: photoIn 1.4s var(--ease) both;
}
.hero-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; }

.note {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: var(--color-surface);
  border: 0.0625rem solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
  animation: noteIn 0.9s var(--ease) both, float 6s ease-in-out infinite;
}
.note strong { display: block; font-size: 0.875em; line-height: 1.3; }
.note small { display: block; font-size: 0.75em; color: var(--color-text-secondary); }
.note-icon {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--color-blush-pink);
  color: var(--color-dark-mauve);
}
.note-1 { top: 18%; left: -3.5rem; animation-delay: 0.6s, 1.5s; }
.note-2 { top: 48%; right: -2rem; animation-delay: 0.85s, 2.5s; }
.note-3 { bottom: 10%; left: -1.5rem; animation-delay: 1.1s, 3.5s; }

/* Stats strip */
.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 9rem 0 0;
  border-top: 0.0625rem solid var(--color-border);
}
.stat {
  padding: 2.5rem 2rem 0 0;
}
.stat + .stat { padding-left: 2rem; border-left: 0.0625rem solid var(--color-border); }
.stat dt {
  font-family: var(--font-heading);
  font-size: 2.5em;
  line-height: 1;
}
.stat dd {
  margin: 0.5rem 0 0;
  font-size: 0.875em;
  color: var(--color-text-secondary);
}

/* Load-in animation */
.hero-in { animation: fadeUp 1s var(--ease) both; animation-delay: var(--d); }

@keyframes fadeUp { from { opacity: 0; transform: translateY(1.25rem); } to { opacity: 1; transform: none; } }
@keyframes photoIn { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: none; } }
@keyframes noteIn { from { opacity: 0; transform: translateY(0.75rem); } to { opacity: 1; transform: none; } }
@keyframes float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -0.4rem; } }

@media (max-width: 64rem) {
  .hero-title { font-size: 3.2em; }
  .hero-grid { gap: 3rem; }
  .note-1 { left: -1.5rem; }
  .note-2 { right: -1rem; }
}
@media (max-width: 48rem) {
  .hero { padding-top: 8rem; min-height: 0; }
  .hero-grid { grid-template-columns: 1fr; }
  .hero-visual { max-width: 26rem; margin-inline: auto; width: 100%; }
  .note-1 { left: -0.75rem; }
  .note-2 { right: -0.75rem; }
  .note-3 { left: 0.5rem; }
  .stats { grid-template-columns: repeat(2, 1fr); margin-top: 5rem; }
  .stat:nth-child(3) { padding-left: 0; border-left: 0; }
  .stat:nth-child(n + 3) { padding-top: 1.5rem; }
}
@media (max-width: 40rem) {
  .hero-title { font-size: 2.5em; }
  .hero-text { font-size: 1em; }
  .stat dt { font-size: 2em; }
}
</style>
