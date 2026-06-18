<template>
  <article class="tab-content">
    <h3>Cast</h3>
    <ul>
      <li v-for="actor in movie.cast" :key="actor">{{ actor }}</li>
    </ul>
  </article>
</template>

<script setup lang="ts">
import type { Movie } from '@/data/movies'

defineProps<{
  movie: Movie
}>()
</script>

<style scoped>
.tab-content {
  padding: 18px;
  border-radius: 20px;
  background: rgba(18, 31, 54, 0.03);
}

h3 {
  margin: 0 0 10px;
}

ul {
  margin: 0;
  padding-left: 18px;
  color: #4d5a6f;
  line-height: 1.8;
}
</style>
