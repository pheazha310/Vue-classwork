<template>
  <section v-if="project" class="content-card detail-card">
    <p class="section-label">Project {{ project.id }}</p>
    <h2>{{ project.title }}</h2>
    <p>{{ project.details }}</p>

    <div class="tag-row">
      <span v-for="item in project.stack" :key="item" class="tag">{{ item }}</span>
    </div>

    <RouterLink to="/projects" class="button button-secondary">Back to Projects</RouterLink>
  </section>

  <section v-else class="content-card detail-card">
    <p class="section-label">Project not found</p>
    <h2>No project matches id "{{ id }}"</h2>
    <p>The route worked, but there is no matching record in the data array.</p>
    <RouterLink to="/projects" class="button button-secondary">Back to Projects</RouterLink>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getProjectById } from '@/data/projects'

const route = useRoute()
const id = computed(() => String(route.params.id ?? ''))
const project = computed(() => getProjectById(id.value))
</script>
