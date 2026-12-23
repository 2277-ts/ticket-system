<!-- 工单状态标签：给一个 status 数字，显示对应颜色的文字标签 -->
<template>
  <a-tag :color="ticketStatusType(status)" :bordered="false">
    {{ ticketStatusText(status) }}
  </a-tag>
</template>

<script setup lang="ts">
// 从 constants 里取"数字 → 文字/颜色"的映射
import { ticketStatusText, ticketStatusType } from '@/constants'

// props：父组件传入的工单状态数字
defineProps<{ status?: number }>()
</script>
