<template>
  <section class="base-card">
    <header v-if="$slots.header" class="base-card__header">
      <slot name="header" />
    </header>

    <div class="base-card__body">
      <slot />
      <slot name="body" />
    </div>
  </section>
</template>

<style scoped>
.base-card {
  overflow: hidden;
  border: 1px solid rgba(19, 34, 56, 0.08);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 18px 42px rgba(19, 34, 56, 0.08);
  backdrop-filter: blur(12px);
}

.base-card__header {
  padding: 18px 18px 0;
}

.base-card__body {
  padding: 18px;
}
</style>
