<script setup lang="ts">
import { vReveal } from '../directives/reveal'

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
// [dayIndex, startRow, span, label, tone]
const events: [number, number, number, string, string][] = [
  [0, 1, 2, 'Team sync', 'rose'],
  [1, 2, 1, 'Client call', 'pink'],
  [1, 4, 2, 'Focus time', 'mauve'],
  [2, 1, 1, 'Supplier', 'rose'],
  [3, 3, 2, 'Board prep', 'pink'],
  [4, 1, 3, 'Focus time', 'mauve'],
]
</script>

<template>
  <section id="services" class="section services">
    <div class="container">
      <header class="services-head">
        <div>
          <span v-reveal class="eyebrow">What I do</span>
          <h2 v-reveal="100" class="section-title">
            The tasks you put off,<br /><em>done well.</em>
          </h2>
        </div>
        <p v-reveal="200" class="lede">
          This is what my work looks like when it lands with you. Clean, clear and on time.
        </p>
      </header>

      <div class="bento">
        <!-- Inbox -->
        <article v-reveal class="card card-inbox">
          <div class="card-text">
            <span class="card-tag"><UIcon name="i-lucide-inbox" /> Inbox</span>
            <h3>Email, sorted every day</h3>
            <p>I reply to the simple ones, file the rest, and only flag what really needs you.</p>
          </div>
          <div class="mock inbox" aria-hidden="true">
            <div class="inbox-row is-flag">
              <span class="label label-flag">Needs you</span>
              <span class="inbox-from">New client — contract</span>
              <UIcon name="i-lucide-star" class="star" />
            </div>
            <div class="inbox-row">
              <span class="label label-done">Replied</span>
              <span class="inbox-from">Supplier — delivery date</span>
            </div>
            <div class="inbox-row">
              <span class="label label-done">Replied</span>
              <span class="inbox-from">Event invite — RSVP sent</span>
            </div>
            <div class="inbox-row">
              <span class="label label-file">Filed</span>
              <span class="inbox-from">Invoice #2041 → Finance</span>
            </div>
            <div class="inbox-row">
              <span class="label label-file">Filed</span>
              <span class="inbox-from">Newsletter → Read later</span>
            </div>
          </div>
        </article>

        <!-- Calendar -->
        <article v-reveal="100" class="card card-calendar">
          <div class="card-text">
            <span class="card-tag"><UIcon name="i-lucide-calendar-days" /> Calendar</span>
            <h3>A week that makes sense</h3>
            <p>Meetings booked, reminders sent, and real time kept free for focus.</p>
          </div>
          <div class="mock calendar" aria-hidden="true">
            <div v-for="d in week" :key="d" class="cal-day">{{ d }}</div>
            <div
              v-for="(e, i) in events"
              :key="i"
              class="cal-event"
              :class="`tone-${e[4]}`"
              :style="{ gridColumn: e[0] + 1, gridRow: `${e[1] + 1} / span ${e[2]}` }"
            >
              {{ e[3] }}
            </div>
          </div>
        </article>

        <!-- Travel -->
        <article v-reveal class="card card-travel">
          <div class="card-text">
            <span class="card-tag"><UIcon name="i-lucide-plane" /> Travel</span>
            <h3>Trips planned to the detail</h3>
            <p>Flights, hotels and transfers. My years in five-star hotels show here.</p>
          </div>
          <div class="mock ticket" aria-hidden="true">
            <div class="ticket-route">
              <div><b>CGK</b><small>Jakarta</small></div>
              <UIcon name="i-lucide-plane" class="ticket-plane" />
              <div class="right"><b>SIN</b><small>Singapore</small></div>
            </div>
            <div class="ticket-meta">
              <span><small>Date</small>12 Mar</span>
              <span><small>Seat</small>4A</span>
              <span><small>Hotel</small>Confirmed</span>
            </div>
          </div>
        </article>

        <!-- Research -->
        <article v-reveal="100" class="card card-research">
          <div class="card-text">
            <span class="card-tag"><UIcon name="i-lucide-search" /> Research</span>
            <h3>Answers, not homework</h3>
            <p>Suppliers, venues, markets — compared in one clear page so you can decide fast.</p>
          </div>
          <div class="mock compare" aria-hidden="true">
            <div class="compare-row head"><span>Venue</span><span>Price</span><span>Rating</span></div>
            <div class="compare-row best"><span>Option A</span><span>$$</span><span>★★★★★</span></div>
            <div class="compare-row"><span>Option B</span><span>$$$</span><span>★★★★</span></div>
            <div class="compare-row"><span>Option C</span><span>$</span><span>★★★</span></div>
          </div>
        </article>

        <!-- Social -->
        <article v-reveal="200" class="card card-social">
          <div class="card-text">
            <span class="card-tag"><UIcon name="i-lucide-image" /> Social media</span>
            <h3>Posts that go out on time</h3>
            <p>Your content planned and scheduled, so your page never goes quiet.</p>
          </div>
          <div class="mock posts" aria-hidden="true">
            <div v-for="(day, i) in ['Mon', 'Wed', 'Fri']" :key="day" class="post" :class="`post-${i}`">
              <span>{{ day }}</span>
              <UIcon name="i-lucide-clock-3" />
            </div>
          </div>
        </article>

        <!-- Admin -->
        <article v-reveal="300" class="card card-admin">
          <div class="card-text">
            <span class="card-tag"><UIcon name="i-lucide-file-check-2" /> Admin</span>
            <h3>Documents & data, in order</h3>
            <p>Spreadsheets updated, files named, notes taken. The quiet work that keeps you running.</p>
          </div>
          <div class="mock files" aria-hidden="true">
            <div class="file"><UIcon name="i-lucide-folder" /> Clients 2026</div>
            <div class="file"><UIcon name="i-lucide-sheet" /> Leads — updated today</div>
            <div class="file"><UIcon name="i-lucide-file-text" /> Meeting notes — Tue</div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-head {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: end;
  margin-bottom: 6rem;
}
.services-head .section-title { margin-top: 1.5rem; }
.services-head .lede { justify-self: end; }

.bento {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 2rem;
}
.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
  padding: 2.75rem;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 0.0625rem solid var(--color-border);
  overflow: hidden;
  transition: transform 0.5s var(--ease), box-shadow 0.5s var(--ease);
}
.card:hover { transform: translateY(-0.25rem); box-shadow: var(--shadow-soft); }

.card-inbox { grid-column: span 3; grid-row: span 2; background: var(--color-blush-pink); }
.card-calendar { grid-column: span 3; grid-row: span 2; }
.card-travel { grid-column: span 2; background: var(--color-rose); }
.card-research { grid-column: span 2; }
.card-social { grid-column: span 2; background: var(--color-blush-pink); }
.card-admin { grid-column: span 6; flex-direction: row; align-items: center; }

.card-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75em;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}
.card h3 {
  margin-top: 1rem;
  font-size: 1.5em;
}
.card p {
  margin-top: 0.75rem;
  font-size: 0.9em;
  color: var(--color-text-secondary);
  max-width: 28rem;
}

/* Shared mock surface */
.mock {
  font-size: 0.8em;
  border-radius: var(--radius);
  background: var(--color-surface);
  border: 0.0625rem solid var(--color-border);
}

/* Inbox */
.inbox { padding: 0.5rem; }
.inbox-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
}
.inbox-row + .inbox-row { border-top: 0.0625rem solid var(--color-border); border-radius: 0; }
.inbox-row.is-flag { background: var(--color-cream); font-weight: 700; }
.inbox-from { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.star { color: #C98A93; }
.label {
  flex-shrink: 0;
  min-width: 5.5rem;
  text-align: center;
  padding: 0.15rem 0.6rem;
  border-radius: 999rem;
  font-size: 0.85em;
  font-weight: 700;
}
.label-flag { background: var(--color-dusty-pink); }
.label-done { background: #E3F0E9; color: #3F7A60; }
.label-file { background: #F1ECE7; color: var(--color-text-secondary); }

/* Calendar */
.calendar {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: auto repeat(5, 2.25rem);
  gap: 0.35rem;
  padding: 0.75rem;
}
.cal-day {
  grid-row: 1;
  text-align: center;
  font-weight: 700;
  color: var(--color-text-secondary);
  padding-bottom: 0.25rem;
}
.cal-event {
  padding: 0.3rem 0.45rem;
  border-radius: 0.4rem;
  font-size: 0.9em;
  line-height: 1.25;
  overflow: hidden;
}
.tone-rose { background: var(--color-rose); }
.tone-pink { background: var(--color-dusty-pink); }
.tone-mauve {
  background: repeating-linear-gradient(-45deg, var(--color-blush-pink) 0 0.4rem, var(--color-cream) 0.4rem 0.8rem);
  color: var(--color-text-secondary);
  font-style: italic;
}

/* Ticket */
.ticket { padding: 1rem 1.1rem; }
.ticket-route {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.85rem;
  border-bottom: 0.0625rem dashed var(--color-dusty-pink);
}
.ticket-route b { display: block; font-family: var(--font-heading); font-size: 1.75em; font-weight: 500; line-height: 1; }
.ticket-route small { color: var(--color-text-secondary); }
.ticket-route .right { text-align: right; }
.ticket-plane { font-size: 1.4em; color: #B9848C; }
.ticket-meta {
  display: flex;
  justify-content: space-between;
  padding-top: 0.75rem;
  font-weight: 700;
}
.ticket-meta small {
  display: block;
  font-weight: 400;
  color: var(--color-text-secondary);
}

/* Compare */
.compare { overflow: hidden; }
.compare-row {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr 1fr;
  padding: 0.55rem 0.9rem;
}
.compare-row + .compare-row { border-top: 0.0625rem solid var(--color-border); }
.compare-row.head { color: var(--color-text-secondary); font-weight: 700; background: var(--color-cream); }
.compare-row.best { background: var(--color-blush-pink); font-weight: 700; }
.compare-row span:last-child { color: #C98A93; letter-spacing: 0.05em; }

/* Posts */
.posts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  background: none;
  border: 0;
}
.post {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  aspect-ratio: 1;
  padding: 0.5rem;
  border-radius: 0.6rem;
  font-weight: 700;
}
.post-0 { background: linear-gradient(160deg, var(--color-dusty-pink), var(--color-rose)); }
.post-1 { background: linear-gradient(160deg, var(--color-cream), var(--color-dusty-pink)); }
.post-2 { background: linear-gradient(160deg, var(--color-rose), #D9A3AB); }

/* Files */
.files {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  background: none;
  border: 0;
  flex-shrink: 0;
}
.file {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  background: var(--color-cream);
  border: 0.0625rem solid var(--color-border);
}

@media (max-width: 64rem) {
  .card-travel, .card-research { grid-column: span 3; }
  .card-social { grid-column: span 6; }
  .card-social .posts { max-width: 20rem; }
  .card-admin { flex-direction: column; align-items: stretch; }
}
@media (max-width: 48rem) {
  .services-head { grid-template-columns: 1fr; }
  .services-head .lede { justify-self: start; }
  .bento { grid-template-columns: 1fr; }
  .card { grid-column: auto !important; grid-row: auto !important; }
}
@media (max-width: 40rem) {
  .card { padding: 1.75rem; }
  .card h3 { font-size: 1.3em; }
}
</style>
