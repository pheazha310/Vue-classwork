import { createRouter, createWebHistory } from 'vue-router'
import { getMovieById } from '@/data/movies'
import { auth } from '@/auth'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/movies',
      name: 'movies',
      component: () => import('@/views/MoviesView.vue'),
    },
    {
      path: '/movies/:id',
      name: 'movie-detail',
      component: () => import('@/views/MovieDetailView.vue'),
      beforeEnter: (to) => {
        const movieId = Number(to.params.id)

        if (!Number.isFinite(movieId) || !getMovieById(movieId)) {
          return {
            name: 'not-found',
            params: { pathMatch: ['movies', String(to.params.id)] },
          }
        }

        return true
      },
      props: true,
      children: [
        {
          path: '',
          redirect: { name: 'movie-overview' },
        },
        {
          path: 'overview',
          name: 'movie-overview',
          component: () => import('@/components/MovieOverview.vue'),
          props: true,
        },
        {
          path: 'cast',
          name: 'movie-cast',
          component: () => import('@/components/MovieCast.vue'),
          props: true,
        },
      ],
    },
    {
      path: '/watchlist',
      name: 'watchlist',
      component: () => import('@/views/WatchlistView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'home' }
  }

  return true
})

export default router
