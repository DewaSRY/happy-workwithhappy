<script setup lang="ts">
import { computed, ref } from 'vue'
import { images, todoList } from '../data/site'
import { vReveal } from '../directives/reveal'

const withHappy = ref(true)
const leftForYou = computed(() =>
  withHappy.value ? todoList.filter((t) => !t.handled).length : todoList.length,
)
</script>

<template>
  <section class="section compare">
    <div class="container compare-grid">
      <figure v-reveal class="compare-photo">
        <img
          :src="images.standing"
          alt="Happy Gultom standing with arms crossed, smiling"
          width="1068"
          height="1600"
          loading="lazy"
        />
      </figure>

      <div class="compare-body">
        <span v-reveal class="eyebrow">See the difference</span>
        <h2 v-reveal="100" class="section-title">
          Same week. <em>Less on your mind.</em>
        </h2>
        <p v-reveal="200" class="lede">Tap the switch and watch your to-do list change.</p>

        <div v-reveal="250" class="switch" role="radiogroup" aria-label="Show to-do list">
          <button type="button" role="radio" :aria-checked="!withHappy" :class="{ active: !withHappy }" @click="withHappy = false">
            Without Happy
          </button>
          <button type="button" role="radio" :aria-checked="withHappy" :class="{ active: withHappy }" @click="withHappy = true">
            With Happy
          </button>
          <span class="switch-pill" :class="{ right: withHappy }" aria-hidden="true" />
        </div>

        <div v-reveal="300" class="todo">
          <div class="todo-head">
            <strong>Your to-do list</strong>
            <span class="todo-count" aria-live="polite">
              <b>{{ leftForYou }}</b> {{ leftForYou === 1 ? 'task' : 'tasks' }} for you
            </span>
          </div>
          <ul>
            <li
              v-for="(item, i) in todoList"
              :key="item.text"
              :class="{ done: withHappy && item.handled }"
              :style="{ transitionDelay: `${i * 40}ms` }"
            >
              <span class="box">
                <UIcon v-if="withHappy && item.handled" name="i-lucide-check" />
              </span>
              <span class="todo-text">{{ item.text }}</span>
              <span class="by">done by Happy</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.compare { background: var(--color-blush-pink); }
.compare-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 7rem;
  align-items: center;
}
.compare-photo {
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 3 / 4;
}
.compare-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; }

.compare-body .section-title { margin-top: 1.5rem; }
.compare-body .lede { margin-top: 1.5rem; }

/* Toggle */
.switch {
  position: relative;
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 3rem;
  padding: 0.3rem;
  border-radius: 999rem;
  background: var(--color-surface);
  border: 0.0625rem solid var(--color-border);
}
.switch button {
  position: relative;
  z-index: 1;
  padding: 0.6rem 1.25rem;
  border: 0;
  background: none;
  font-family: var(--font-body);
  font-size: 0.9em;
  font-weight: 700;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: color 0.3s var(--ease);
}
.switch button.active { color: var(--color-cream); }
.switch-pill {
  position: absolute;
  top: 0.3rem;
  bottom: 0.3rem;
  left: 0.3rem;
  width: calc(50% - 0.3rem);
  border-radius: 999rem;
  background: var(--color-dark-mauve);
  transition: transform 0.45s var(--ease);
}
.switch-pill.right { transform: translateX(100%); }

/* List */
.todo {
  margin-top: 2.5rem;
  padding: 2.25rem;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-soft);
}
.todo-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: 1rem;
  border-bottom: 0.0625rem solid var(--color-border);
}
.todo-head strong { font-family: var(--font-heading); font-size: 1.25em; font-weight: 500; }
.todo-count { font-size: 0.875em; color: var(--color-text-secondary); }
.todo-count b { font-family: var(--font-heading); font-size: 1.5em; color: var(--color-dark-mauve); }

.todo ul { list-style: none; margin: 0; padding: 0; }
.todo li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0;
  font-size: 0.95em;
  transition: color 0.4s var(--ease), opacity 0.4s var(--ease);
}
.box {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 0.35rem;
  border: 0.09rem solid var(--color-dusty-pink);
  font-size: 0.8em;
  transition: background-color 0.4s var(--ease);
}
.todo-text {
  position: relative;
  flex: 1;
}
.todo-text::after {
  content: '';
  position: absolute;
  left: 0;
  top: 52%;
  height: 0.0625rem;
  width: 100%;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s var(--ease);
  transition-delay: inherit;
}
.by {
  font-size: 0.75em;
  font-weight: 700;
  padding: 0.1rem 0.6rem;
  border-radius: 999rem;
  background: var(--color-blush-pink);
  opacity: 0;
  transform: translateX(-0.5rem);
  transition: opacity 0.4s var(--ease), transform 0.4s var(--ease);
  transition-delay: inherit;
  white-space: nowrap;
}
.todo li.done { color: var(--color-text-secondary); }
.todo li.done .box { background: var(--color-dusty-pink); }
.todo li.done .todo-text::after { transform: scaleX(1); }
.todo li.done .by { opacity: 1; transform: none; }

@media (max-width: 64rem) {
  .compare-grid { gap: 3rem; }
}
@media (max-width: 48rem) {
  .compare-grid { grid-template-columns: 1fr; }
  .compare-photo { display: none; }
}
@media (max-width: 40rem) {
  .todo { padding: 1.25rem; }
  .by { display: none; }
}
</style>
