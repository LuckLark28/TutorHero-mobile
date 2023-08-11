import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/app',
    //   name: 'app',
    //   component: () => import('@/views/customerViews/home/home.vue')
    // },
    // {
    //   path: '/tutor-detail',
    //   name: 'tutor-detail',
    //   component: () => import('@/views/customerViews/tutorList/tutorDetail.vue')
    // },
  ]
})

export default router
