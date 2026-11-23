<script setup lang="ts">
import { dayTimeline } from '../data/site'
import { vReveal } from '../directives/reveal'
</script>

<template>
  <section class="section day">
    <div class="container day-grid">
      <div class="day-intro">
        <span v-reveal class="eyebrow">A normal day</span>
        <h2 v-reveal="100" class="section-title">
          Your morning, <em>already handled.</em>
        </h2>
        <p v-reveal="200" class="lede">
          Indonesia is six hours ahead of Europe. While you sleep, I work.
          By the time you open your laptop, this is done.
        </p>

        <ol class="timeline">
          <li v-for="(item, i) in dayTimeline" :key="item.wib" v-reveal="i * 90" class="timeline-item">
            <div class="timeline-time">
              <span class="time-main">{{ item.away }}</span>
              <span class="time-sub">in Berlin</span>
            </div>
            <div class="timeline-body">
              <h3>{{ item.task }}</h3>
              <p>{{ item.detail }}</p>
            </div>
          </li>
        </ol>
      </div>

      <!-- The daily summary she sends: proof, not promise -->
      <div v-reveal="150" class="phone-wrap">
        <div class="phone" role="img" aria-label="Example of Happy's daily WhatsApp summary">
          <div class="phone-top">
            <span class="avatar">H</span>
            <div>
              <strong>Happy</strong>
              <small>online</small>
            </div>
          </div>
          <div class="chat">
            <div class="bubble">
              <p>Good morning ☀️ Here is your day:</p>
              <ul>
                <li><span class="tick">✓</span> <b>Inbox</b> — 47 emails sorted, 12 replied. 3 need you (starred).</li>
                <li><span class="tick">✓</span> <b>Meetings</b> — Tue 10:00 &amp; 14:00 confirmed. Agendas sent.</li>
                <li><span class="tick">✓</span> <b>Offsite</b> — 5 venues compared. Link in your Drive.</li>
                <li><span class="tick">✓</span> <b>Singapore</b> — Flight + hotel booked. Details in your calendar.</li>
              </ul>
              <p>Have a lovely day! 🌸</p>
              <span class="bubble-time">08:30 ✓✓</span>
            </div>
            <div class="bubble bubble-me">
              Amazing, thank you!! 🙏
              <span class="bubble-time">08:42</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.day { background: var(--color-surface); }
.day-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 7rem;
  align-items: center;
}
.day-intro .section-title { margin-top: 1.5rem; }
.day-intro .lede { margin-top: 1.75rem; }

.timeline {
  list-style: none;
  margin: 5rem 0 0;
  padding: 0;
}
.timeline-item {
  display: grid;
  grid-template-columns: 6rem 1fr;
  gap: 2rem;
  padding: 2rem 0;
  border-top: 0.0625rem solid var(--color-border);
}
.timeline-item:last-child { border-bottom: 0.0625rem solid var(--color-border); }
.time-main {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.5em;
  line-height: 1.1;
}
.time-sub {
  display: block;
  font-size: 0.75em;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.timeline-body h3 {
  font-family: var(--font-body);
  font-size: 1em;
  font-weight: 700;
}
.timeline-body p {
  font-size: 0.875em;
  color: var(--color-text-secondary);
}

/* Phone mock */
.phone-wrap {
  position: relative;
  display: flex;
  justify-content: center;
}
.phone-wrap::before {
  content: '';
  position: absolute;
  inset: 8% -6% -4% 10%;
  background: var(--color-rose);
  border-radius: var(--radius-lg);
  z-index: 0;
}
.phone {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 22rem;
  border-radius: 2rem;
  overflow: hidden;
  background: #F3EDE6;
  border: 0.5rem solid var(--color-dark-mauve);
  box-shadow: 0 2rem 3rem -1.5rem rgba(85, 67, 74, 0.45);
}
.phone-top {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  background: var(--color-dark-mauve);
  color: var(--color-cream);
}
.phone-top strong { display: block; font-size: 0.9em; line-height: 1.2; }
.phone-top small { display: block; font-size: 0.7em; opacity: 0.75; }
.avatar {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--color-dusty-pink);
  color: var(--color-dark-mauve);
  font-family: var(--font-heading);
  font-size: 1em;
}
.chat {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem 1rem 1.5rem;
}
.bubble {
  position: relative;
  max-width: 92%;
  padding: 0.75rem 0.9rem 1.4rem;
  border-radius: 0 var(--radius) var(--radius) var(--radius);
  background: var(--color-surface);
  font-size: 0.85em;
  line-height: 1.55;
  box-shadow: 0 0.0625rem 0.125rem rgba(85, 67, 74, 0.08);
}
.bubble ul { list-style: none; margin: 0.5rem 0; padding: 0; display: grid; gap: 0.4rem; }
.bubble li { display: flex; gap: 0.4rem; }
.tick { color: #4F9A7A; font-weight: 700; }
.bubble-me {
  align-self: flex-end;
  border-radius: var(--radius) 0 var(--radius) var(--radius);
  background: var(--color-blush-pink);
  padding-right: 3.5rem;
  padding-bottom: 0.75rem;
}
.bubble-time {
  position: absolute;
  right: 0.6rem;
  bottom: 0.35rem;
  font-size: 0.75em;
  color: var(--color-text-secondary);
}

@media (max-width: 64rem) {
  .day-grid { gap: 4rem; }
}
@media (max-width: 48rem) {
  .day-grid { grid-template-columns: 1fr; gap: 5rem; }
  .phone-wrap::before { inset: 8% -0.5rem -1rem 2rem; }
  .timeline-item { grid-template-columns: 4.5rem 1fr; gap: 1rem; }
}
</style>
