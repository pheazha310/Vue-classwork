<template>
  <div class="shell">
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark">VP</span>
        <div>
          <p class="eyebrow">Vue Router Practice</p>
          <h1>Portfolio / Blog</h1>
        </div>
      </div>

      <nav class="nav">
        <RouterLink to="/" class="nav-link">Home</RouterLink>
        <RouterLink to="/about" class="nav-link">About</RouterLink>
        <RouterLink to="/projects" class="nav-link">Projects</RouterLink>
      </nav>
    </header>

    <main class="page">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts"></script>
