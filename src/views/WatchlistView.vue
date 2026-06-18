<template>
  <section class="watchlist">
    <div class="panel">
      <p class="eyebrow">Protected Route</p>
      <h2>Watchlist</h2>

      <p class="lead">
        This page is only available when the in-memory auth flag is enabled from
        the top-right button.
      </p>

      <div class="watchlist-grid">
        <article v-for="movie in watchlist" :key="movie.id" class="item">
          <h3>{{ movie.title }}</h3>
          <p>{{ movie.genre }} · {{ movie.year }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { movies } from '@/data/movies'

const watchlist = movies.slice(0, 2)
</script>

<style scoped>
.watchlist {
  padding-bottom: 28px;
}

.panel {
  padding: clamp(22px, 4vw, 36px);
  border: 1px solid rgba(18, 31, 54, 0.1);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.86);
  box-shadow: 0 24px 60px rgba(20, 28, 45, 0.08);
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #c2410c;
}

h2 {
  margin: 0;
  font-size: clamp(1.8rem, 4vw, 2.7rem);
  line-height: 1;
  letter-spacing: -0.05em;
}

.lead {
  max-width: 60ch;
  margin: 14px 0 0;
  color: #4d5a6f;
  line-height: 1.7;
}

.watchlist-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.item {
  padding: 18px;
  border-radius: 22px;
  background: linear-gradient(180deg, rgba(37, 99, 235, 0.08), transparent 46%), #fff;
  border: 1px solid rgba(18, 31, 54, 0.08);
}

.item h3 {
  margin: 0 0 6px;
}

.item p {
  margin: 0;
  color: #56657a;
}

@media (max-width: 700px) {
  .watchlist-grid {
    grid-template-columns: 1fr;
  }
}
</style>
