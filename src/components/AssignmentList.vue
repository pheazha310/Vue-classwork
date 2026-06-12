<script setup lang="ts">
import AssignmentCard from './AssignmentCard.vue'

defineProps<{
  assignments: Array<{
    title: string
    dueDate: string
    status: string
  }>
}>()
</script>

<template>
  <div class="space-y-3">
    <AssignmentCard v-for="(assignment, index) in assignments" :key="index" v-bind="assignment" />
  </div>
</template>

<style scoped></style>
