<!-- ============ 工作台 ============
显示统计卡片 + 最近工单表格。
注意：后端没有"按状态统计数量"的接口，所以这里拉取第一页（最多 100 条）
在内存里算统计。数据量大了以后，更专业的做法是后端加统计接口。 -->

<template>
  <div>
    <!-- 统计卡片：四张渐变卡，活泼有层次 -->
    <a-row :gutter="[16, 16]">
      <a-col :span="6" v-for="item in stats" :key="item.label">
        <a-card :bordered="false" hoverable class="stat-card" :style="{ background: item.bg }">
          <div class="stat-value">{{ item.value }}</div>
          <div class="stat-label">{{ item.label }}</div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 最近工单 -->
    <a-card :bordered="false" class="recent-card">
      <template #title>
        <div class="card-header">
          <span>最近工单</span>
          <a-button type="link" @click="$router.push('/tickets')">查看全部 →</a-button>
        </div>
      </template>

      <a-table :columns="columns" :data-source="recentTickets" :pagination="false" row-key="id" size="middle">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'ticketType'">
            {{ dict.ticketTypeName(record.ticketTypeId) }}
          </template>
          <template v-else-if="column.key === 'priority'">
            {{ dict.priorityName(record.priorityId) }}
          </template>
          <template v-else-if="column.key === 'status'">
            <StatusTag :status="record.status" />
          </template>
          <template v-else-if="column.key === 'submitter'">
            {{ dict.userName(record.submitterId) }}
          </template>
          <template v-else-if="column.key === 'createTime'">
            {{ formatDateTime(record.createTime) }}
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import StatusTag from '@/components/StatusTag.vue'
import { getTicketPage } from '@/api/ticket'
import { useDictStore } from '@/stores/dict'
import { useAuthStore } from '@/stores/auth'
import { formatDateTime } from '@/utils/format'
import type { Ticket } from '@/types'

const dict = useDictStore()
const auth = useAuthStore()

const tickets = ref<Ticket[]>([])

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
  { title: '标题', dataIndex: 'title', key: 'title', minWidth: 200, ellipsis: true },
  { title: '类型', dataIndex: 'ticketTypeId', key: 'ticketType', width: 100 },
  { title: '优先级', dataIndex: 'priorityId', key: 'priority', width: 100 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 110 },
  { title: '提交人', dataIndex: 'submitterId', key: 'submitter', width: 100 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 150 },
]

onMounted(async () => {
  // 并行拉取：工单第一页 + 字典数据
  await Promise.all([
    getTicketPage({ pageNum: 1, pageSize: 100 }).then((res) => {
      tickets.value = res.records
    }),
    dict.loadAll(),
  ])
})

// 统计卡片数据（bg 是每张卡的渐变背景）
const stats = computed(() => {
  // 我提交的：提交人是我
  const mine = tickets.value.filter((t) => t.submitterId === auth.user?.id)
  // 待我处理：分派给我、且还没解决/关闭的
  const assignedOpen = tickets.value.filter((t) => t.assigneeId === auth.user?.id && ![2, 5].includes(t.status))
  return [
    { label: '我提交的', value: mine.length, bg: 'linear-gradient(135deg, #722ED1, #B37FEB)' },
    { label: '待我处理', value: assignedOpen.length, bg: 'linear-gradient(135deg, #FF7A45, #FFA36B)' },
    { label: '处理中', value: tickets.value.filter((t) => t.status === 1).length, bg: 'linear-gradient(135deg, #13C2C2, #5FDEDE)' },
    { label: '已解决', value: tickets.value.filter((t) => t.status === 2).length, bg: 'linear-gradient(135deg, #36CF75, #7BE2A5)' },
  ]
})

// 最近工单：按创建时间倒序取前 8 条
const recentTickets = computed(() => {
  return [...tickets.value]
    .sort((a, b) => String(b.createTime).localeCompare(String(a.createTime)))
    .slice(0, 8)
})
</script>

<style scoped>
.stat-card {
  text-align: center;
  border-radius: 14px;
  box-shadow: 0 6px 18px rgba(43, 33, 80, 0.12);
}
.stat-value {
  font-size: 34px;
  font-weight: bold;
  color: #fff;
}
.stat-label {
  color: rgba(255, 255, 255, 0.88);
  margin-top: 4px;
  font-size: 13px;
}
.recent-card {
  margin-top: 8px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  color: #2b2350;
}
</style>
