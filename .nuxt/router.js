import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _044fc86a = () => interopDefault(import('..\\pages\\about\\index.vue' /* webpackChunkName: "pages/about/index" */))
const _3d3de68a = () => interopDefault(import('..\\pages\\account\\index.vue' /* webpackChunkName: "pages/account/index" */))
const _d0064930 = () => interopDefault(import('..\\pages\\admin\\index.vue' /* webpackChunkName: "pages/admin/index" */))
const _b5f4e206 = () => interopDefault(import('..\\pages\\cart\\index.vue' /* webpackChunkName: "pages/cart/index" */))
const _1bf0a6b7 = () => interopDefault(import('..\\pages\\contact\\index.vue' /* webpackChunkName: "pages/contact/index" */))
const _4be53209 = () => interopDefault(import('..\\pages\\order\\index.vue' /* webpackChunkName: "pages/order/index" */))
const _3cb23eb5 = () => interopDefault(import('..\\pages\\search\\index.vue' /* webpackChunkName: "pages/search/index" */))
const _3aa2d9b8 = () => interopDefault(import('..\\pages\\wishlist\\index.vue' /* webpackChunkName: "pages/wishlist/index" */))
const _339e938c = () => interopDefault(import('..\\pages\\admin\\contact\\index.vue' /* webpackChunkName: "pages/admin/contact/index" */))
const _418fa43a = () => interopDefault(import('..\\pages\\admin\\orders\\index.vue' /* webpackChunkName: "pages/admin/orders/index" */))
const _5d914284 = () => interopDefault(import('..\\pages\\admin\\products\\index.vue' /* webpackChunkName: "pages/admin/products/index" */))
const _7d5bde58 = () => interopDefault(import('..\\pages\\admin\\recyclebin\\index.vue' /* webpackChunkName: "pages/admin/recyclebin/index" */))
const _90409db8 = () => interopDefault(import('..\\pages\\admin\\users\\index.vue' /* webpackChunkName: "pages/admin/users/index" */))
const _122c6fcf = () => interopDefault(import('..\\pages\\admin\\products\\add\\index.vue' /* webpackChunkName: "pages/admin/products/add/index" */))
const _36f72784 = () => interopDefault(import('..\\pages\\product_detail\\_id.vue' /* webpackChunkName: "pages/product_detail/_id" */))
const _57a10846 = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages/index" */))

const emptyFn = () => {}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: '/',
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/about",
    component: _044fc86a,
    name: "about"
  }, {
    path: "/account",
    component: _3d3de68a,
    name: "account"
  }, {
    path: "/admin",
    component: _d0064930,
    name: "admin"
  }, {
    path: "/cart",
    component: _b5f4e206,
    name: "cart"
  }, {
    path: "/contact",
    component: _1bf0a6b7,
    name: "contact"
  }, {
    path: "/order",
    component: _4be53209,
    name: "order"
  }, {
    path: "/search",
    component: _3cb23eb5,
    name: "search"
  }, {
    path: "/wishlist",
    component: _3aa2d9b8,
    name: "wishlist"
  }, {
    path: "/admin/contact",
    component: _339e938c,
    name: "admin-contact"
  }, {
    path: "/admin/orders",
    component: _418fa43a,
    name: "admin-orders"
  }, {
    path: "/admin/products",
    component: _5d914284,
    name: "admin-products"
  }, {
    path: "/admin/recyclebin",
    component: _7d5bde58,
    name: "admin-recyclebin"
  }, {
    path: "/admin/users",
    component: _90409db8,
    name: "admin-users"
  }, {
    path: "/admin/products/add",
    component: _122c6fcf,
    name: "admin-products-add"
  }, {
    path: "/product_detail/:id?",
    component: _36f72784,
    name: "product_detail-id"
  }, {
    path: "/",
    component: _57a10846,
    name: "index"
  }],

  fallback: false
}

export function createRouter (ssrContext, config) {
  const base = (config._app && config._app.basePath) || routerOptions.base
  const router = new Router({ ...routerOptions, base  })

  // TODO: remove in Nuxt 3
  const originalPush = router.push
  router.push = function push (location, onComplete = emptyFn, onAbort) {
    return originalPush.call(this, location, onComplete, onAbort)
  }

  const resolve = router.resolve.bind(router)
  router.resolve = (to, current, append) => {
    if (typeof to === 'string') {
      to = normalizeURL(to)
    }
    return resolve(to, current, append)
  }

  return router
}
