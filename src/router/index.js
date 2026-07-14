import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue')
  },
  {
    path: '/tickets',
    name: 'Tickets',
    component: () => import('@/views/Tickets.vue')
  },
  {
    path: '/knowledge',
    name: 'Knowledge',
    component: () => import('@/views/Knowledge.vue')
  },
  {
    path: '/archives',
    name: 'Archives',
    component: () => import('@/views/Archives.vue')
  },
  {
    path: '/analytics',
    name: 'Analytics',
    component: () => import('@/views/Analytics.vue')
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/Settings.vue')
  },
  {
    path: '/mobile',
    name: 'MobileHome',
    component: () => import('@/views/MobileHome.vue')
  },
  {
    path: '/mobile/submit',
    name: 'MobileSubmit',
    component: () => import('@/views/MobileSubmit.vue')
  },
  {
    path: '/mobile/query',
    name: 'MobileQuery',
    component: () => import('@/views/MobileQuery.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('loggedIn') === 'true'
  const isMobile = to.path.startsWith('/mobile')
  if (to.path !== '/login' && !isMobile && !isLoggedIn) {
    next({ path: '/login' })
  } else {
    next()
  }
})

export default router