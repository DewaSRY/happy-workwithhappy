<script setup lang="ts">
import { images, testimonials } from '../data/site'
import { vReveal } from '../directives/reveal'

const [featured, ...others] = testimonials
</script>

<template>
  <section class="section testimonials">
    <div class="container t-grid">
      <div class="t-main">
        <span v-reveal class="eyebrow">Kind words</span>
        <blockquote v-reveal="100" class="t-featured">
          <span class="t-mark" aria-hidden="true">“</span>
          <p>{{ featured.quote }}</p>
          <footer>
            <span class="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <strong>{{ featured.name }}</strong>
            {{ featured.role }}, {{ featured.place }}
          </footer>
        </blockquote>

        <blockquote v-for="(t, i) in others" :key="t.name" v-reveal="200 + i * 100" class="t-small">
          <p>“{{ t.quote }}”</p>
          <footer>
            <strong>{{ t.name }}</strong> · {{ t.role }}, {{ t.place }}
          </footer>
        </blockquote>
      </div>

      <figure v-reveal="150" class="t-photo">
        <img
          :src="images.portrait"
          alt="Portrait of Happy Gultom with arms crossed"
          width="550"
          height="749"
          loading="lazy"
        />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.testimonials { background: var(--color-rose); }
.t-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.6fr;
  gap: 7rem;
  align-items: center;
}
.t-featured {
  position: relative;
  margin: 4.5rem 0 0;
}
.t-mark {
  position: absolute;
  top: -4.25rem;
  left: -1.25rem;
  font-family: var(--font-heading);
  font-size: 10em;
  line-height: 1;
  color: var(--color-dusty-pink);
  opacity: 0.7;
  pointer-events: none;
}
.t-featured p {
  position: relative;
  font-family: var(--font-heading);
  font-size: 2.5em;
  line-height: 1.2;
}
.t-featured footer {
  margin-top: 2.25rem;
  font-size: 0.9em;
  color: var(--color-text-secondary);
}
.t-featured footer strong {
  display: block;
  color: var(--color-dark-mauve);
  font-size: 1.1em;
}
.stars { display: block; color: #B9848C; letter-spacing: 0.15em; margin-bottom: 0.5rem; }

.t-small {
  margin: 5.5rem 0 0;
  padding: 2.5rem 0 0;
  border-top: 0.0625rem solid rgba(85, 67, 74, 0.18);
  max-width: 36rem;
}
.t-small p {
  font-family: var(--font-heading);
  font-style: italic;
  font-size: 1.25em;
  line-height: 1.45;
}
.t-small footer {
  margin-top: 0.75rem;
  font-size: 0.875em;
  color: var(--color-text-secondary);
}
.t-small footer strong { color: var(--color-dark-mauve); }

.t-photo {
  margin: 0;
  border-radius: 10rem 10rem var(--radius-lg) var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 550 / 749;
}
.t-photo img { width: 100%; height: 100%; object-fit: cover; }

@media (max-width: 64rem) {
  .t-featured p { font-size: 2em; }
  .t-grid { gap: 3rem; }
}
@media (max-width: 48rem) {
  .t-grid { grid-template-columns: 1fr; }
  .t-photo { display: none; }
}
@media (max-width: 40rem) {
  .t-featured p { font-size: 1.6em; }
  .t-mark { font-size: 7em; top: -1.5rem; }
}
</style>
