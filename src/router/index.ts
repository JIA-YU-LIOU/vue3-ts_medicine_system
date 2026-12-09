import { useUserStore } from '@/stores'
import { createRouter, createWebHistory } from 'vue-router'

// 引入進度條
import nProgress from 'nprogress'
import 'nprogress/nprogress.css'

// 設定進度條
nProgress.configure({
  showSpinner: false
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/login/index.vue'),
      meta: { title: '登入' }
    },
    {
      path: '/user/consult',
      name: 'consult',
      component: () => import('@/views/user/ConsultPage.vue'),
      meta: { title: '問診記錄' }
    },
    {
      path: '/user/consult/:id',
      name: 'consult-detail',
      component: () => import('@/views/user/ConsultDetail.vue'),
      meta: { title: '問診詳情' }
    },
    {
      path: '/user/patient',
      name: 'patient',
      component: () => import('@/views/user/PatinetPage.vue'),
      meta: { title: '家庭檔案' }
    },
    {
      path: '/user/address',
      name: 'address',
      component: () => import('@/views/user/AdressPage.vue'),
      meta: { title: '地址管理' }
    },
    {
      path: '/consult/fast',
      name: 'fast',
      component: () => import('@/views/consult/ConsultFast.vue'),
      meta: { title: '即時問診' }
    },
    {
      path: '/consult/dep',
      name: 'dep',
      component: () => import('@/views/consult/ConsultDep.vue'),
      meta: { title: '選擇科室' }
    },
    {
      path: '/consult/illness',
      name: 'illness',
      component: () => import('@/views/consult/ConsultIllness.vue'),
      meta: { title: '病情描述' }
    },
    {
      path: '/consult/pay',
      name: 'consult-pay',
      component: () => import('@/views/consult/ConsultPay.vue'),
      meta: { title: '付款頁' }
    },
    {
      path: '/room',
      name: 'room',
      component: () => import('@/views/room/index.vue'),
      meta: { title: '問診室' },
      beforeEnter: (to) => {
        if (to.query.payResult === 'false') return { name: 'consult' }
      }
    },
    {
      path: '/order',
      name: 'order',
      component: () => import('@/views/order/OrderPage.vue'),
      meta: { title: '藥品訂單' }
    },
    {
      path: '/order/pay',
      name: 'order-pay',
      component: () => import('@/views/order/OrderPay.vue'),
      meta: { title: '購買藥品' }
    },
    {
      path: '/order/pay/result',
      name: 'order-pay-result',
      component: () => import('@/views/order/OrderPayResult.vue'),
      meta: { title: '藥品訂單支付結果' }
    },
    {
      path: '/order/:id',
      name: 'order-detail',
      component: () => import('@/views/order/OrderDetail.vue'),
      meta: { title: '藥品訂單詳情' }
    },
    {
      path: '/order/logistics/:id',
      name: 'order-logistics',
      component: () => import('@/views/order/OrderLogistics.vue'),
      meta: { title: '物流詳情' }
    },
    {
      path: '/prescription',
      name: 'prescription',
      component: () => import('@/views/prescription/PrescriptionPage.vue'),
      meta: { title: '我的處方' }
    },
    {
      path: '/',
      redirect: { name: 'home' },
      component: () => import('@/views/layout/index.vue'),
      children: [
        {
          path: 'home',
          name: 'home',
          component: () => import('@/views/home/index.vue'),
          meta: { title: '首頁' }
        },
        {
          path: 'article',
          name: 'article',
          component: () => import('@/views/article/index.vue'),
          meta: { title: '健康百科' }
        },
        {
          path: 'notify',
          name: 'notify',
          component: () => import('@/views/notify/index.vue'),
          meta: { title: '消息通知' }
        },
        {
          path: 'user',
          name: 'user',
          component: () => import('@/views/user/index.vue'),
          meta: { title: '個人中心' }
        }
      ]
    }
  ]
})

// 前置路由守衛
router.beforeEach((to) => {
  nProgress.start()
  // 取得 token
  const userStore = useUserStore()
  // 白名單
  const whiteList = ['/login']
  if (!userStore.user?.token && !whiteList.includes(to.path)) return '/login'
})

// 後置路由守衛
router.afterEach((to) => {
  document.title = `${to.meta.title || ''}-診療系統`
  nProgress.done()
})

export default router
