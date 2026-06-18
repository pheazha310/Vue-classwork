<template>
  <BaseCard class="student-card">
    <template #header>
      <div class="student-card__header">
        <img class="student-card__avatar" :src="student.image" :alt="student.name" />

        <div class="student-card__title">
          <h2>{{ student.name }}</h2>
          <p>{{ student.major }}</p>
        </div>

        <button
          class="favorite-btn"
          type="button"
          :aria-pressed="isFavorite"
          :aria-label="isFavorite ? `Remove ${student.name} from favorites` : `Mark ${student.name} as favorite`"
          @click="$emit('toggle-favorite', student.id)"
        >
          {{ isFavorite ? '★' : '☆' }}
        </button>
      </div>
    </template>

    <template #body>
      <p class="student-card__meta">Age: {{ student.age }}</p>

      <div class="student-card__actions">
        <button class="button button--primary" type="button" @click="$emit('view-detail', student)">
          View Detail
        </button>
        <button class="button button--ghost" type="button" @click="$emit('delete-student', student.id)">
          Delete
        </button>
      </div>
    </template>
  </BaseCard>
</template>

<script setup>
import BaseCard from './BaseCard.vue'

defineProps({
  student: {
    type: Object,
    required: true,
  },
  isFavorite: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['view-detail', 'toggle-favorite', 'delete-student'])
</script>

<style scoped>
.student-card {
  height: 100%;
}

.student-card__header {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto;
  gap: 14px;
  align-items: center;
}

.student-card__avatar {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  object-fit: cover;
  background: #dce6f3;
}

.student-card__title {
  min-width: 0;
}

.student-card__title h2 {
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.2;
}

.student-card__title p {
  margin: 4px 0 0;
  color: #5f6f84;
  font-size: 0.9rem;
}

.favorite-btn {
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 14px;
  background: #eef3ff;
  color: #3f57d7;
  font-size: 1.2rem;
  cursor: pointer;
  transition:
    transform 0.12s ease,
    background-color 0.15s ease;
}

.favorite-btn:hover {
  background: #e2e9ff;
}

.favorite-btn:active {
  transform: translateY(1px);
}

.student-card__meta {
  margin: 0;
  color: #324055;
  font-size: 0.95rem;
}

.student-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.button {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.12s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;
}

.button:hover {
  box-shadow: 0 10px 20px rgba(19, 34, 56, 0.08);
}

.button:active {
  transform: translateY(1px);
}

.button--primary {
  background: #4d63ff;
  color: #fff;
}

.button--primary:hover {
  background: #4055ec;
}

.button--ghost {
  background: #eef3ff;
  color: #3f57d7;
}

.button--ghost:hover {
  background: #e2e9ff;
}

@media (max-width: 420px) {
  .student-card__header {
    grid-template-columns: 56px minmax(0, 1fr);
  }

  .favorite-btn {
    grid-column: 2;
    justify-self: start;
  }
}
</style>
