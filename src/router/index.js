import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/t4',
      name: 't4',
      component: () => import('../views/TrabView.vue')
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
