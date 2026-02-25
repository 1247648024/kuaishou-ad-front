import Vue from 'vue'
import Router from 'vue-router'
import Index from '@/page/Index'
import Export from '@/page/Export'

Vue.use(Router)

export const routes = [
  {
    path: '/',
    name: 'Index',
    component: Index
  },
  {
    path: '/export',
    name: 'Export',
    component: Export
  }
]

let router = new Router({
  mode: 'history',
  routes: routes
})

export default router
