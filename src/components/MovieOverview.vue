<template>
  <article class="tab-content">
    <h3>Overview</h3>
    <p>{{ movie.overview }}</p>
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

p {
  margin: 0;
  color: #4d5a6f;
  line-height: 1.7;
}
</style>
