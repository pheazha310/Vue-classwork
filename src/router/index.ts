import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import AboutPage from '@/views/AboutPage.vue'
import ProjectsPage from '@/views/ProjectsPage.vue'
import ProjectDetailPage from '@/views/ProjectDetailPage.vue'
import NotFound from '@/views/NotFound.vue'

export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/about',
    name: 'about',
    component: AboutPage,
  },
  {
    path: '/projects',
    name: 'projects',
    component: ProjectsPage,
  },
  {
    path: '/projects/:id',
    name: 'project-detail',
    component: ProjectDetailPage,
  },
  {
    // Catch-all 404 must be last.
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
