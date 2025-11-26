import { createRouter, createWebHistory } from 'vue-router'
import Products from '../components/Product.vue'

const routes = [
  { path: '/', redirect: '/products' },
  { path: '/products', component: Products },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
