// ============ 路由配置 ============
// 每个 path 对应浏览器地址栏里的一个 URL，对应渲染一个页面组件
//
// 结构分两层：
//   /login、/register                 → 独立页面（不需要登录）
//   /（MainLayout 主框架）             → 登录后才能访问，里面再套子路由
//     MainLayout 里有个 <router-view>，子路由在这里渲染

import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { public: true }, // 公开页面：未登录也能访问
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { public: true },
  },
  {
    path: '/forget-password',
    name: 'forget-password',
    component: () => import('@/views/ForgetPasswordView.vue'),
    meta: { public: true },
  },
  {
    // 主框架：所有登录后的页面都挂在它下面
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard', // 访问 / 自动跳到工作台
    children: [
      { path: 'dashboard', name: 'dashboard', component: () => import('@/views/DashboardView.vue') },
      // 我的工单：meta.filter 标记为 assigned，列表页据此强制按"分派给我"过滤
      { path: 'my-tickets', name: 'my-tickets', component: () => import('@/views/TicketListView.vue'), meta: { filter: 'assigned' } },
      { path: 'tickets', name: 'tickets', component: () => import('@/views/TicketListView.vue') },
      // 注意：/tickets/new 是静态路径，优先级高于 /tickets/:id，不会冲突
      { path: 'tickets/new', name: 'ticket-new', component: () => import('@/views/TicketFormView.vue') },
      { path: 'tickets/:id/edit', name: 'ticket-edit', component: () => import('@/views/TicketFormView.vue') },
      { path: 'tickets/:id', name: 'ticket-detail', component: () => import('@/views/TicketDetailView.vue') },
      // 系统管理
      { path: 'users', name: 'users', component: () => import('@/views/UserView.vue') },
      { path: 'departments', name: 'departments', component: () => import('@/views/DepartmentView.vue') },
      { path: 'ticket-types', name: 'ticket-types', component: () => import('@/views/TicketTypeView.vue') },
      { path: 'priorities', name: 'priorities', component: () => import('@/views/PriorityView.vue') },
      // 个人中心
      { path: 'profile', name: 'profile', component: () => import('@/views/ProfileView.vue') },
    ],
  },
  // 兜底：任何没匹配到的路径都回工作台
  { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
]

const router = createRouter({
  history: createWebHistory(), // 使用浏览器 history 模式，URL 没有 #
  routes,
})

// ---- 路由守卫：每次跳转前执行 ----
// 作用是拦截"没登录的人访问需要登录的页面"
router.beforeEach((to) => {
  const auth = useAuthStore()

  // 目标是公开页面（登录/注册）→ 放行
  if (to.meta.public) return true

  // 没登录 → 踢回登录页
  if (!auth.user) return { name: 'login' }

  // 其他情况放行
  return true
})

export default router
