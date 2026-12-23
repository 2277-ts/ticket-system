<!-- ============ 主框架 ============
布局：左侧菜单栏 + 右侧内容区。
登录后的所有页面都渲染在右侧的 <router-view> 里。
菜单用 Ant Design Vue 的 a-menu，点菜单项 → 跳对应路由。 -->

<template>
  <a-layout class="layout">
    <!-- 左侧菜单栏 -->
    <a-layout-sider width="220" class="aside">
      <!-- 顶部 Logo 区 -->
      <div class="logo">
        <span class="logo-icon">🎫</span>
        <span>工单管理系统</span>
      </div>

      <!-- 菜单：selectedKeys 高亮当前路由；点击事件里 push 路由 -->
      <a-menu
        theme="dark"
        mode="inline"
        :selected-keys="[route.path]"
        :default-open-keys="['admin']"
        class="menu"
        @click="handleMenuClick"
      >
        <!-- 工作台 -->
        <a-menu-item key="/dashboard">
          <DashboardOutlined />
          <span>工作台</span>
        </a-menu-item>

        <!-- 我的工单：分派给我处理的工单（assigneeId = 当前用户） -->
        <a-menu-item key="/my-tickets">
          <CarryOutOutlined />
          <span>我的工单</span>
        </a-menu-item>
        <a-menu-item key="/tickets">
          <UnorderedListOutlined />
          <span>工单列表</span>
        </a-menu-item>
        <a-menu-item key="/tickets/new">
          <PlusOutlined />
          <span>新建工单</span>
        </a-menu-item>

        <!-- 系统管理：只有管理员能看（role = 1） -->
        <a-sub-menu v-if="isAdmin(auth.user ?? undefined)" key="admin">
          <template #title>
            <SettingOutlined />
            <span>系统管理</span>
          </template>
          <a-menu-item key="/users">用户管理</a-menu-item>
          <a-menu-item key="/departments">部门管理</a-menu-item>
          <a-menu-item key="/ticket-types">工单类型</a-menu-item>
          <a-menu-item key="/priorities">优先级</a-menu-item>
        </a-sub-menu>

        <!-- 个人中心 -->
        <a-menu-item key="/profile">
          <UserOutlined />
          <span>个人中心</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <a-layout>
      <!-- 顶栏：当前页标题 + 右侧用户头像/退出 -->
      <a-layout-header class="header">
        <div class="header-title">{{ pageTitle }}</div>

        <a-dropdown>
          <div class="user-info">
            <a-avatar class="avatar" size="small">{{ userInitial }}</a-avatar>
            <span class="username">{{ auth.user?.realName || auth.user?.username }}</span>
            <DownOutlined class="arrow" />
          </div>
          <template #overlay>
            <a-menu @click="handleUserMenuClick">
              <a-menu-item key="profile">个人中心</a-menu-item>
              <a-menu-divider />
              <a-menu-item key="logout">退出登录</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </a-layout-header>

      <!-- 内容区：当前路由的页面组件渲染在这里 -->
      <a-layout-content class="main">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { isAdmin } from '@/constants'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

// 根据当前路由地址显示顶栏标题（简单映射）
const pageTitle = computed(() => {
  const map: Record<string, string> = {
    '/dashboard': '工作台',
    '/my-tickets': '我的工单',
    '/tickets': '工单列表',
    '/tickets/new': '新建工单',
    '/users': '用户管理',
    '/departments': '部门管理',
    '/ticket-types': '工单类型',
    '/priorities': '优先级',
    '/profile': '个人中心',
  }
  // 详情页/编辑页的路径带 id，取开头部分匹配
  return map[route.path] ?? map[route.path.replace(/\/\d+.*$/, '')] ?? '工单系统'
})

// 头像显示名字的第一个字
const userInitial = computed(() => {
  const name = auth.user?.realName || auth.user?.username || 'U'
  return name.charAt(0).toUpperCase()
})

// 侧边菜单点击：key 是路由地址，直接跳转
function handleMenuClick({ key }: { key: string }) {
  if (key.startsWith('/')) router.push(key)
}

// 顶栏用户下拉点击
function handleUserMenuClick({ key }: { key: string }) {
  if (key === 'logout') {
    auth.clearUser() // 清掉登录态
    router.push('/login')
  } else if (key === 'profile') {
    router.push('/profile')
  }
}
</script>

<style scoped>
.layout {
  height: 100vh; /* 撑满整个窗口高度 */
}
.aside {
  background: #2b2550; /* 深紫罗兰侧边栏 */
}
.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #fff;
  font-size: 17px;
  font-weight: bold;
  background: linear-gradient(135deg, #2b2550, #3b2f7a); /* 深紫渐变 */
}
.logo-icon {
  font-size: 20px;
}
.menu {
  border-inline-end: none !important; /* 去掉菜单右边框，视觉更干净 */
  background: #2b2550; /* 和侧边栏同色，深紫罗兰 */
  padding: 8px;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  line-height: 60px;
  padding: 0 24px;
  border-bottom: 1px solid #efeaff;
  background: #fff;
}
.header-title {
  font-size: 16px;
  font-weight: bold;
  color: #2b2350;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #333;
  padding: 0 8px;
}
.avatar {
  background: #722ed1; /* 紫罗兰头像底 */
}
.username {
  color: #2b2350;
  font-weight: 500;
}
.arrow {
  font-size: 12px;
  color: #8a84b2;
}
.main {
  padding: 20px;
  overflow: auto;
}
</style>
