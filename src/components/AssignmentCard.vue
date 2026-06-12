<script setup lang="ts">
defineProps<{
  title: string
  dueDate: string
  status: string
}>()
</script>

<template>
  <div class="bg-white rounded-lg shadow p-4">
    <h3 class="font-semibold text-gray-900">{{ title }}</h3>
    <div class="mt-3 flex items-center justify-between">
      <span class="text-sm text-gray-600">{{ dueDate }}</span>
      <span
        :class="[
          'px-3 py-1 rounded-full text-sm font-medium',
          status === 'completed'
            ? 'bg-green-100 text-green-800'
            : 'bg-yellow-100 text-yellow-800'
        ]"
      >
        {{ status }}
      </span>
    </div>
  </div>
</template>

<style scoped></style>
