<script setup lang="ts">
defineProps<{
  avatar: string
  fullName: string
  email: string
  batch: string
  track: string
}>()
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex items-center space-x-4">
      <img :src="avatar" :alt="fullName" class="w-16 h-16 rounded-full object-cover" />
      <div class="flex-1">
        <h3 class="text-lg font-semibold text-gray-900">{{ fullName }}</h3>
        <p class="text-sm text-gray-600">{{ email }}</p>
        <div class="mt-2 flex space-x-2">
          <span class="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">{{ batch }}</span>
          <span class="px-2 py-1 bg-green-50 text-green-700 text-xs rounded">{{ track }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
