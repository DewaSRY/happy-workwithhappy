<script setup lang="ts">
import { images } from '../data/site'
import { vReveal } from '../directives/reveal'
</script>

<template>
  <section class="banner" aria-label="Happy's promise">
    <img
      :src="images.banner"
      alt=""
      width="1067"
      height="894"
      loading="lazy"
      class="banner-img"
    />
    <div class="container banner-inner">
      <blockquote v-reveal class="banner-quote">
        <p>“I treat every client like the most important guest in the hotel.”</p>
        <footer>— Happy · <em>Hospitality first, always.</em></footer>
      </blockquote>
    </div>
  </section>
</template>

<style scoped>
.banner {
  position: relative;
  overflow: hidden;
  background: #ECEEF4;
  min-height: 44rem;
  display: flex;
  align-items: center;
}
.banner-img {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 100%;
  width: auto;
  max-width: none;
  object-fit: cover;
  -webkit-mask-image: linear-gradient(to right, #000 65%, transparent);
  mask-image: linear-gradient(to right, #000 65%, transparent);
}
.banner-inner {
  position: relative;
  display: flex;
  justify-content: flex-end;
}
.banner-quote {
  max-width: 34rem;
  margin: 0;
  padding: 3.5rem;
  background: rgba(255, 248, 240, 0.85);
  backdrop-filter: blur(0.5rem);
  border-radius: var(--radius-lg);
}
.banner-quote p {
  font-family: var(--font-heading);
  font-size: 2.25em;
  line-height: 1.25;
}
.banner-quote footer {
  margin-top: 2rem;
  font-size: 0.9em;
  color: var(--color-text-secondary);
}

@media (max-width: 64rem) {
  .banner-img { left: -12rem; }
  .banner-quote p { font-size: 1.85em; }
}
@media (max-width: 48rem) {
  .banner { min-height: 0; flex-direction: column; align-items: stretch; }
  .banner-img { position: static; width: 100%; height: 20rem; object-position: 30% 30%; -webkit-mask-image: none; mask-image: none; }
  .banner-inner { margin-top: -4rem; padding-bottom: 2rem; }
  .banner-quote { padding: 1.75rem; }
  .banner-quote p { font-size: 1.5em; }
}
</style>
