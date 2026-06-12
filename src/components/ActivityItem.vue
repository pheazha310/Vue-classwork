<script setup lang="ts">
defineProps<{
  activityName: string
  date: string
  type: string
}>()
</script>

<template>
  <div class="flex items-start space-x-4 py-3 border-b border-gray-200 last:border-b-0">
    <div
      :class="[
        'w-3 h-3 rounded-full mt-2',
        type === 'submit'
          ? 'bg-green-500'
          : type === 'quiz'
            ? 'bg-blue-500'
            : 'bg-purple-500'
      ]"
    />
    <div class="flex-1">
      <p class="font-medium text-gray-900">{{ activityName }}</p>
      <p class="text-sm text-gray-600">{{ date }}</p>
    </div>
    <span
      :class="[
        'text-xs px-2 py-1 rounded',
        type === 'submit'
          ? 'bg-green-50 text-green-700'
          : type === 'quiz'
            ? 'bg-blue-50 text-blue-700'
            : 'bg-purple-50 text-purple-700'
      ]"
    >
      {{ type }}
    </span>
  </div>
</template>

<style scoped></style>
