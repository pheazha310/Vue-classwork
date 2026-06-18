<template>
  <BaseCard class="detail-card">
    <template #header>
      <div class="detail-card__header">
        <h2>Student Information</h2>
        <button class="close-btn" type="button" @click="$emit('close')">Close</button>
      </div>
    </template>

    <template #body>
      <div class="detail-card__body">
        <img class="detail-card__avatar" :src="student.image" :alt="student.name" />

        <div class="detail-card__content">
          <p><span>Name :</span> {{ student.name }}</p>
          <p><span>Age :</span> {{ student.age }}</p>
          <p><span>Major :</span> {{ student.major }}</p>
        </div>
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
})

defineEmits(['close'])
</script>

<style scoped>
.detail-card {
  margin-top: 24px;
}

.detail-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.detail-card__header h2 {
  margin: 0;
  font-size: 1.15rem;
}

.close-btn {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  color: #3f57d7;
  background: #eef3ff;
  transition: background-color 0.15s ease;
}

.close-btn:hover {
  background: #e2e9ff;
}

.detail-card__body {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 18px;
  align-items: center;
}

.detail-card__avatar {
  width: 120px;
  height: 120px;
  border-radius: 28px;
  object-fit: cover;
  background: #dce6f3;
}

.detail-card__content p {
  margin: 0 0 10px;
  color: #324055;
  line-height: 1.5;
}

.detail-card__content span {
  font-weight: 800;
  color: #132238;
}

@media (max-width: 520px) {
  .detail-card__body {
    grid-template-columns: 1fr;
  }

  .detail-card__avatar {
    width: 96px;
    height: 96px;
  }
}
</style>
