<script setup lang="ts">
import { images } from '../data/site'
import { vReveal } from '../directives/reveal'

const facts = [
  { icon: 'i-lucide-building-2', text: '13 years in five-star hotel sales' },
  { icon: 'i-lucide-landmark', text: 'Trusted by government & embassy clients' },
  { icon: 'i-lucide-languages', text: 'Fluent English, native Indonesian' },
  { icon: 'i-lucide-lock', text: 'NDA on request' },
]
</script>

<template>
  <section id="about" class="section about">
    <div class="container about-grid">
      <div class="about-photo-wrap">
        <figure v-reveal class="about-photo">
          <img
            :src="images.about"
            alt="Happy Gultom in a white blazer and dress, standing in a hotel lobby"
            width="888"
            height="1600"
            loading="lazy"
          />
        </figure>
        <figcaption v-reveal="200" class="about-caption">
          Happy Gultom<br /><span>Founder, Work With Happy</span>
        </figcaption>
      </div>

      <div class="about-body">
        <span v-reveal class="eyebrow">Meet Happy</span>
        <h2 v-reveal="100" class="section-title">
          Five-star service,<br /><em>now for your business.</em>
        </h2>

        <div v-reveal="200" class="about-text">
          <p>
            For 13 years I worked in sales at five-star hotels. I looked after government and
            embassy guests — people who notice every detail, and where nothing can be late.
          </p>
          <p>
            Now I bring that same care to founders and busy leaders around the world.
            You work with me directly. No agency, no handoffs. From your first message, it’s me.
          </p>
        </div>

        <ul class="facts">
          <li v-for="(f, i) in facts" :key="f.text" v-reveal="250 + i * 80">
            <span class="fact-icon"><UIcon :name="f.icon" /></span>
            {{ f.text }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 8rem;
  align-items: center;
}
.about-photo-wrap { position: relative; }
.about-photo {
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 3 / 4.4;
}
.about-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 12%; }
.about-caption {
  position: absolute;
  right: -2rem;
  bottom: 2.5rem;
  padding: 1rem 1.5rem;
  background: var(--color-cream);
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
  font-family: var(--font-heading);
  font-size: 1.15em;
  line-height: 1.3;
}
.about-caption span {
  font-family: var(--font-body);
  font-size: 0.7em;
  color: var(--color-text-secondary);
}

.about-body .section-title { margin-top: 1.5rem; }
.about-text {
  display: grid;
  gap: 1.75rem;
  margin-top: 3rem;
  max-width: 34rem;
  font-size: 1.05em;
  color: var(--color-text-secondary);
}
.facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem 2rem;
  margin: 4rem 0 0;
  padding: 3rem 0 0;
  list-style: none;
  border-top: 0.0625rem solid var(--color-border);
}
.facts li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9em;
}
.fact-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: var(--color-blush-pink);
}

@media (max-width: 64rem) {
  .about-grid { gap: 5rem; }
  .about-caption { right: -1rem; }
}
@media (max-width: 48rem) {
  .about-grid { grid-template-columns: 1fr; }
  .about-photo-wrap { max-width: 24rem; }
  .about-caption { right: -0.5rem; }
}
@media (max-width: 40rem) {
  .facts { grid-template-columns: 1fr; }
}
</style>
