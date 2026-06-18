<template>
  <section class="movies-page">
    <div class="panel">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Movie List</p>
          <h2>All movies</h2>
        </div>

        <label class="filter">
          <span>Genre</span>
          <select :value="selectedGenre" @change="updateGenre">
            <option value="All">All</option>
            <option v-for="genre in genres" :key="genre" :value="genre">
              {{ genre }}
            </option>
          </select>
        </label>
      </div>

      <div v-if="filteredMovies.length" class="movie-grid">
        <article v-for="movie in filteredMovies" :key="movie.id" class="movie-card">
          <div class="movie-card__meta">
            <span>{{ movie.year }}</span>
            <span>{{ movie.genre }}</span>
          </div>

          <h3>
            <RouterLink
              class="movie-link"
              :to="{ name: 'movie-detail', params: { id: movie.id } }"
            >
              {{ movie.title }}
            </RouterLink>
          </h3>

          <p>{{ movie.overview }}</p>
        </article>
      </div>

      <div v-else class="empty-state">
        <h3>No movies match this genre.</h3>
        <p>Try another filter or switch back to All.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { movies } from '@/data/movies'

const router = useRouter()
const route = useRoute()

const genres = ['Drama', 'Sci-Fi', 'Romance']

const selectedGenre = computed(() => {
  return typeof route.query.genre === 'string' ? route.query.genre : 'All'
})

const filteredMovies = computed(() => {
  if (selectedGenre.value === 'All') {
    return movies
  }

  return movies.filter((movie) => movie.genre === selectedGenre.value)
})

function updateGenre(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  const query = { ...route.query }

  if (value === 'All') {
    delete query.genre
  } else {
    query.genre = value
  }

  router.push({ query })
}
</script>

<style scoped>
.movies-page {
  padding-bottom: 28px;
}

.panel {
  padding: clamp(20px, 4vw, 34px);
  border: 1px solid rgba(18, 31, 54, 0.1);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.84);
  box-shadow: 0 24px 60px rgba(20, 28, 45, 0.08);
}

.panel__header {
  display: flex;
  gap: 18px;
  justify-content: space-between;
  align-items: end;
  margin-bottom: 24px;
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
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  line-height: 1;
  letter-spacing: -0.05em;
}

.filter {
  display: grid;
  gap: 8px;
  min-width: 180px;
}

.filter span {
  font-size: 0.82rem;
  font-weight: 700;
  color: #334155;
}

select {
  border: 1px solid rgba(18, 31, 54, 0.12);
  border-radius: 14px;
  padding: 12px 14px;
  font: inherit;
  background: #fff;
  color: #132238;
}

.movie-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.movie-card {
  padding: 18px;
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(249, 115, 22, 0.08), transparent 42%),
    #ffffff;
  border: 1px solid rgba(18, 31, 54, 0.08);
}

.movie-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.movie-card__meta span {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  background: rgba(18, 31, 54, 0.06);
  color: #475569;
}

h3 {
  margin: 0;
  font-size: 1.15rem;
  line-height: 1.3;
}

.movie-link {
  color: #132238;
  text-decoration: none;
}

.movie-link:hover {
  color: #c2410c;
}

p {
  margin: 12px 0 0;
  color: #56657a;
  line-height: 1.65;
}

.empty-state {
  padding: 28px;
  border-radius: 22px;
  background: rgba(18, 31, 54, 0.03);
  text-align: center;
}

.empty-state h3 {
  margin: 0 0 8px;
}

@media (max-width: 940px) {
  .movie-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .panel__header {
    flex-direction: column;
    align-items: stretch;
  }

  .filter {
    min-width: 0;
  }

  .movie-grid {
    grid-template-columns: 1fr;
  }
}
</style>
