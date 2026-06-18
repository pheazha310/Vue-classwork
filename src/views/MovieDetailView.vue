<template>
  <section v-if="movie" class="detail-page">
    <div class="detail-card">
      <button class="back-button" type="button" @click="goBack">
        ← Back to all movies
      </button>

      <p class="eyebrow">Movie Detail</p>
      <h2>{{ movie.title }}</h2>

      <div class="meta">
        <span>{{ movie.year }}</span>
        <span>{{ movie.genre }}</span>
      </div>

      <p class="summary">{{ movie.overview }}</p>

      <nav class="tabs" aria-label="Movie detail tabs">
        <RouterLink
          :to="{ name: 'movie-overview', params: { id: movie.id } }"
          class="tab-link"
        >
          Overview
        </RouterLink>
        <RouterLink
          :to="{ name: 'movie-cast', params: { id: movie.id } }"
          class="tab-link"
        >
          Cast
        </RouterLink>
      </nav>

      <div class="tab-panel">
        <RouterView v-slot="{ Component }">
          <component :is="Component" :movie="movie" />
        </RouterView>
      </div>
    </div>
  </section>

  <section v-else class="detail-page">
    <div class="detail-card detail-card--empty">
      <p class="eyebrow">Movie Detail</p>
      <h2>Movie not found</h2>
      <p class="summary">
        The movie you requested is not in the catalog.
      </p>
      <RouterLink class="home-link" to="/movies">Return to movies</RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { getMovieById } from '@/data/movies'

const route = useRoute()
const router = useRouter()

const movie = computed(() => {
  const id = Number(route.params.id)
  return Number.isFinite(id) ? getMovieById(id) ?? null : null
})

function goBack() {
  router.push({ name: 'movies' })
}
</script>

<style scoped>
.detail-page {
  padding-bottom: 28px;
}

.detail-card {
  padding: clamp(22px, 4vw, 36px);
  border: 1px solid rgba(18, 31, 54, 0.1);
  border-radius: 28px;
  background:
    radial-gradient(circle at top right, rgba(249, 115, 22, 0.12), transparent 30%),
    rgba(255, 255, 255, 0.86);
  box-shadow: 0 24px 60px rgba(20, 28, 45, 0.08);
}

.back-button {
  margin-bottom: 20px;
  border: 0;
  padding: 0;
  background: transparent;
  color: #c2410c;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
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
  font-size: clamp(1.8rem, 4vw, 3rem);
  line-height: 1;
  letter-spacing: -0.05em;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.meta span {
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  background: rgba(18, 31, 54, 0.06);
  color: #475569;
}

.summary {
  max-width: 66ch;
  margin: 18px 0 0;
  color: #4d5a6f;
  line-height: 1.7;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.tab-link {
  padding: 10px 14px;
  border-radius: 999px;
  text-decoration: none;
  color: #132238;
  background: rgba(18, 31, 54, 0.05);
}

.tab-link.router-link-active,
.tab-link.router-link-exact-active {
  background: linear-gradient(135deg, #1d4ed8, #2563eb);
  color: #fff;
}

.tab-panel {
  margin-top: 22px;
}

.detail-card--empty {
  text-align: center;
}

.home-link {
  display: inline-flex;
  margin-top: 16px;
  color: #c2410c;
  font-weight: 700;
}
</style>
