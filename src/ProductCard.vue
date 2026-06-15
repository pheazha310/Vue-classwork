<template>
  <div class="product-card">
    <!-- Named slot: badge (top-right corner) -->
    <div class="card-badge">
      <slot name="badge" />
    </div>

    <!-- Default slot with scoped slot prop: isLiked -->
    <div class="card-body">
      <slot :liked="isLiked" />
    </div>

    <!-- Named slot: actions (bottom) -->
    <div class="card-actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Internal liked state exposed via scoped slot
const isLiked = ref(false)
</script>

<style scoped>
.product-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.10);
  overflow: hidden;
  width: 280px;
  transition: box-shadow 0.2s ease;
}

.product-card:hover {
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.15);
}

/* Badge slot sits in the top-right corner */
.card-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 1;
}

/* Default slot body */
.card-body {
  padding: 24px 20px 16px;
  flex: 1;
}

/* Actions slot at the bottom */
.card-actions {
  display: flex;
  gap: 10px;
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  background: #fafafa;
}
</style>