<script setup lang="ts">
import StatCard from './StatCard.vue'

defineProps<{
  stats: Array<{
    title: string
    value: string | number
    icon: string
  }>
}>()
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <StatCard v-for="(stat, index) in stats" :key="index" v-bind="stat" />
  </div>
</template>

<style scoped></style>
