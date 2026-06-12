<script setup lang="ts">
defineProps<{
  courseName: string
  instructor: string
  progress: number
}>()
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-xl font-semibold text-gray-900">{{ courseName }}</h2>
    <p class="text-sm text-gray-600 mt-1">Instructor: {{ instructor }}</p>
    <div class="mt-4">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-medium text-gray-700">Progress</span>
        <span class="text-sm font-semibold text-gray-900">{{ progress }}%</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2">
        <div
          class="bg-green-500 h-2 rounded-full transition-all"
          :style="{ width: progress + '%' }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
