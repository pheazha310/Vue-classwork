<template>
  <section class="not-found">
    <div class="panel">
      <p class="eyebrow">404</p>
      <h2>Page not found</h2>
      <p class="lead">
        The URL you opened does not match any CineCatalog page.
      </p>

      <RouterLink class="home-link" to="/">Go home</RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.not-found {
  padding-bottom: 28px;
}

.panel {
  padding: clamp(22px, 4vw, 36px);
  border: 1px solid rgba(18, 31, 54, 0.1);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.86);
  box-shadow: 0 24px 60px rgba(20, 28, 45, 0.08);
  text-align: center;
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #c2410c;
}

h2 {
  margin: 0;
  font-size: clamp(1.8rem, 4vw, 2.7rem);
  line-height: 1;
  letter-spacing: -0.05em;
}

.lead {
  max-width: 56ch;
  margin: 14px auto 0;
  color: #4d5a6f;
  line-height: 1.7;
}

.home-link {
  display: inline-flex;
  margin-top: 18px;
  padding: 10px 14px;
  border-radius: 999px;
  text-decoration: none;
  color: #fff;
  background: linear-gradient(135deg, #c2410c, #f97316);
}
</style>
