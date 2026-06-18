<template>
  <div class="app-shell">
    <header class="topbar">
      <div>
        <p class="eyebrow">Vue Router Practice</p>
        <h1>CineCatalog</h1>
      </div>

      <nav class="nav" aria-label="Primary">
        <RouterLink to="/" class="nav-link">Home</RouterLink>
        <RouterLink to="/movies" class="nav-link">Movies</RouterLink>
        <RouterLink to="/watchlist" class="nav-link">Watchlist</RouterLink>
      </nav>

      <button class="auth-button" type="button" @click="toggleAuth">
        {{ authButtonLabel }}
      </button>
    </header>

    <main class="page">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { auth } from '@/auth'

const authButtonLabel = computed(() => (auth.isLoggedIn ? 'Log out' : 'Log in'))

function toggleAuth() {
  auth.isLoggedIn = !auth.isLoggedIn
}
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  padding: 24px;
}

.topbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 20px;
  align-items: center;
  width: min(1120px, 100%);
  margin: 0 auto 28px;
  padding: 20px 24px;
  border: 1px solid rgba(18, 31, 54, 0.1);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 20px 48px rgba(20, 28, 45, 0.08);
  backdrop-filter: blur(14px);
}

.eyebrow {
  margin: 0 0 4px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #c2410c;
}

h1 {
  margin: 0;
  font-size: clamp(1.7rem, 4vw, 2.4rem);
  line-height: 1;
  letter-spacing: -0.05em;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.nav-link {
  padding: 10px 14px;
  border-radius: 999px;
  text-decoration: none;
  color: #132238;
  background: rgba(18, 31, 54, 0.04);
  transition:
    transform 0.14s ease,
    background-color 0.14s ease,
    color 0.14s ease;
}

.nav-link:hover {
  transform: translateY(-1px);
  background: rgba(194, 65, 12, 0.1);
  color: #9a3412;
}

.nav-link.router-link-active,
.nav-link.router-link-exact-active {
  background: linear-gradient(135deg, #c2410c, #f97316);
  color: #fff;
}

.auth-button {
  border: 0;
  border-radius: 999px;
  padding: 11px 16px;
  font: inherit;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #1d4ed8, #2563eb);
  cursor: pointer;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.24);
}

.page {
  width: min(1120px, 100%);
  margin: 0 auto;
}

@media (max-width: 900px) {
  .topbar {
    grid-template-columns: 1fr;
    justify-items: start;
  }

  .nav {
    justify-content: flex-start;
  }
}

@media (max-width: 640px) {
  .app-shell {
    padding: 14px;
  }

  .topbar {
    padding: 18px;
    border-radius: 20px;
  }
}
</style>
