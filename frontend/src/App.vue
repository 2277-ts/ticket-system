<template>
  <!-- a-config-provider：Ant Design 的主题提供者。
  它包住整个路由出口，用 :theme 注入薄荷紫罗兰配色，子页面全部生效。
  :locale="zhCN" 把组件内置文案（分页、表格空数据等）变成中文。 -->
  <a-config-provider :locale="zhCN" :theme="themeConfig">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import zhCN from 'ant-design-vue/es/locale/zh_CN' // 中文文案包
import { themeConfig } from '@/theme' // 薄荷紫罗兰主题配置
</script>
