// ============ 应用入口文件 ============
// 整个前端程序的"起跑线"：创建 Vue 应用、装上各种插件、挂载到页面

import { createApp } from 'vue'
import { createPinia } from 'pinia' // Pinia 全局状态管理
import Antd, { ConfigProvider } from 'ant-design-vue' // Ant Design Vue 组件库
import 'ant-design-vue/dist/reset.css' // Ant Design Vue 的样式文件（必须引入，否则组件没有样式）
import * as Icons from '@ant-design/icons-vue' // 图标库

import App from './App.vue' // 根组件
import router from './router' // 路由
import { themeConfig } from './theme' // 主题配置（薄荷紫罗兰）
import './style.css' // 全局自定义样式

// 把主题喂给"静态方法"（message 提示 / Modal 确认框等）
// 这些方法是在组件外直接调用的，够不到 <a-config-provider>，
// 所以要用 ConfigProvider.config 单独告诉它们主题色。
ConfigProvider.config({ theme: themeConfig as any })

// createApp(App)：用根组件 App.vue 创建应用实例
const app = createApp(App)

// 注册 Ant Design 图标：图标库里所有图标都注册成全局组件
// 这样模板里可以直接写 <UserOutlined />、<LockOutlined /> 这样的标签
for (const [key, component] of Object.entries(Icons)) {
  app.component(key, component)
}

// app.use(xxx)：把插件装到应用上，装完组件里就能用了
app.use(createPinia()) // 注意：createPinia() 要加括号调用！之前写 createPinia 传的是函数本体
app.use(router) // 路由插件
app.use(Antd) // Ant Design Vue 组件库（全量引入，省心；要优化体积再用按需引入）

// 把应用挂载到 index.html 里 id="app" 的 div 上
app.mount('#app')
