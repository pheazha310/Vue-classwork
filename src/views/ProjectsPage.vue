<template>
  <section class="content-stack">
    <div class="content-card intro-card">
      <p class="section-label">Projects</p>
      <h2>Featured work</h2>
      <p>
        These mock projects are linked to a dynamic route. Click one to load the detail view from
        the URL id.
      </p>
    </div>

    <div class="project-grid">
      <article v-for="project in projects" :key="project.id" class="project-card">
        <p class="project-id">Project {{ project.id }}</p>
        <h3>{{ project.title }}</h3>
        <p>{{ project.summary }}</p>
        <div class="tag-row">
          <span v-for="item in project.stack" :key="item" class="tag">{{ item }}</span>
        </div>
        <RouterLink :to="`/projects/${project.id}`" class="button button-secondary">
          Open Details
        </RouterLink>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { projects } from '@/data/projects'
</script>
