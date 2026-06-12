<script setup lang="ts">
import ActivityItem from './ActivityItem.vue'

defineProps<{
  activities: Array<{
    activityName: string
    date: string
    type: string
  }>
}>()
</script>

<template>
  <div class="bg-white rounded-lg shadow p-4">
    <ActivityItem v-for="(activity, index) in activities" :key="index" v-bind="activity" />
  </div>
</template>

<style scoped></style>
