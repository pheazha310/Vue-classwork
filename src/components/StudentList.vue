<template>
  <section class="list-section">
    <div class="list-grid" v-if="students.length">
      <StudentCard
        v-for="student in students"
        :key="student.id"
        :student="student"
        :is-favorite="favoriteIds.includes(student.id)"
        @view-detail="$emit('view-detail', $event)"
        @toggle-favorite="$emit('toggle-favorite', $event)"
        @delete-student="$emit('delete-student', $event)"
      />
    </div>

    <BaseCard v-else class="empty-state">
      <template #header>
        <h2>No students found</h2>
      </template>
      <template #body>
        <p>Try a different search term.</p>
      </template>
    </BaseCard>
  </section>
</template>

<script setup>
import BaseCard from './BaseCard.vue'
import StudentCard from './StudentCard.vue'

defineProps({
  students: {
    type: Array,
    default: () => [],
  },
  favoriteIds: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['view-detail', 'toggle-favorite', 'delete-student'])
</script>

<style scoped>
.list-section {
  margin-top: 28px;
}

.list-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 18px;
}

.empty-state h2 {
  margin: 0;
  font-size: 1.15rem;
}

.empty-state p {
  margin: 8px 0 0;
  color: #5f6f84;
}
</style>
