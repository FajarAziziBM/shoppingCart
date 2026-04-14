import Vue from 'vue'
import VueRouter from 'vue-router'
import Product from '../views/product/productIndex.vue'
import ProductDetail from '../views/product/productDetail.vue'
import Cart from '../views/cart/cartIndex.vue'
import NotFound from '../views/errors/404Handling.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'product',
    component: Product
  },
  {
    path: '/product/:id',
    name: 'productdetail',
    component: ProductDetail
  },
  {
    path: '/cart',
    name: 'cart',
    component: Cart
  },
  {
    path: '*',
    name: 'notfound',
    component: NotFound
  }

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
