<!-- ============ 工单列表页 ============
功能：搜索筛选、分页、查看/编辑/删除。
后端只支持 pageNum/pageSize 分页，没有按标题/状态筛选的接口，
所以这里一次拉取前 200 条，在内存里筛选 + 分页（数据量大了要加后端筛选接口）。 -->

<template>
  <div>
    <!-- 顶部：搜索 + 新建按钮 -->
    <div class="toolbar">
      <a-space wrap>
        <a-input v-model:value="keyword" placeholder="搜索工单标题" allow-clear style="width: 220px" @change="handleSearch" />
        <a-select v-model:value="statusFilter" placeholder="全部状态" allow-clear style="width: 140px" @change="handleSearch">
          <a-select-option v-for="(v, k) in TICKET_STATUS" :key="k" :value="Number(k)">
            {{ v.text }}
          </a-select-option>
        </a-select>
        <!-- 我的工单模式下显示提示；普通列表才显示"只看我的"（那是按提交人过滤的） -->
        <a-tag v-if="assignedMode" color="processing" :bordered="false">分派给我处理的工单</a-tag>
        <a-checkbox v-if="!assignedMode" v-model:checked="onlyMine" @change="handleSearch">只看我的</a-checkbox>
      </a-space>
      <a-button type="primary" @click="$router.push('/tickets/new')">
        <template #icon><PlusOutlined /></template>
        新建工单
      </a-button>
    </div>

    <!-- 工单表格：columns 定义列，bodyCell 插槽自定义单元格内容 -->
    <a-table :columns="columns" :data-source="pageRecords" :pagination="false" row-key="id" size="middle">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'title'">
          <span class="title-cell">{{ record.title }}</span>
        </template>
        <template v-else-if="column.key === 'ticketType'">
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
        <template v-else-if="column.key === 'assignee'">
          {{ dict.userName(record.assigneeId) }}
        </template>
        <template v-else-if="column.key === 'createTime'">
          {{ formatDateTime(record.createTime) }}
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" size="small" @click="$router.push(`/tickets/${record.id}`)">详情</a-button>
            <a-button type="link" size="small" @click="$router.push(`/tickets/${record.id}/edit`)">编辑</a-button>
            <a-button type="link" size="small" danger @click="handleDelete(record)">删除</a-button>
          </a-space>
        </template>
      </template>
    </a-table>

    <!-- 分页器 -->
    <div class="pagination">
      <a-pagination
        v-model:current="currentPage"
        v-model:page-size="pageSize"
        :total="filtered.length"
        :page-size-options="['10', '20', '50']"
        :show-total="(total: number) => `共 ${total} 条`"
        show-size-changer
        show-jumper
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Modal, message } from 'ant-design-vue'
import StatusTag from '@/components/StatusTag.vue'
import { getTicketPage, deleteTicket } from '@/api/ticket'
import { useDictStore } from '@/stores/dict'
import { useAuthStore } from '@/stores/auth'
import { formatDateTime } from '@/utils/format'
import { TICKET_STATUS } from '@/constants'
import type { Ticket } from '@/types'

const dict = useDictStore()
const auth = useAuthStore()
const route = useRoute()

// 是否"我的工单"模式：路由 meta 里带了 filter=assigned 就是
// 这个模式下，强制只看分派给当前用户的工单
const assignedMode = computed(() => route.meta.filter === 'assigned')

// 表格列定义（key 用来在 bodyCell 里判断是哪一列）
const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
  { title: '标题', dataIndex: 'title', key: 'title', minWidth: 180, ellipsis: true },
  { title: '类型', dataIndex: 'ticketTypeId', key: 'ticketType', width: 100 },
  { title: '优先级', dataIndex: 'priorityId', key: 'priority', width: 100 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 100 },
  { title: '提交人', dataIndex: 'submitterId', key: 'submitter', width: 100 },
  { title: '处理人', dataIndex: 'assigneeId', key: 'assignee', width: 100 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 150 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' as const },
]

// 全部工单（内存中的数据源）
const allTickets = ref<Ticket[]>([])

// 搜索条件
const keyword = ref('')
const statusFilter = ref<number | undefined>()
const onlyMine = ref(false)

// 分页
const currentPage = ref(1)
const pageSize = ref(10)

onMounted(async () => {
  // 拉取工单 + 字典数据（页面里所有 id→名字 的翻译都靠 dict）
  await Promise.all([
    getTicketPage({ pageNum: 1, pageSize: 200 }).then((res) => {
      allTickets.value = res.records
    }),
    dict.loadAll(),
  ])
})

// 搜索条件变化时，回到第一页
function handleSearch() {
  currentPage.value = 1
}

// 按条件过滤后的工单
const filtered = computed(() => {
  let list = allTickets.value

  // 我的工单模式：只看分派给当前用户的
  if (assignedMode.value) {
    list = list.filter((t) => t.assigneeId === auth.user?.id)
  }

  // 按标题模糊搜索
  if (keyword.value.trim()) {
    const kw = keyword.value.trim().toLowerCase()
    list = list.filter((t) => t.title.toLowerCase().includes(kw))
  }

  // 按状态筛选（清空下拉时是 undefined，不会进入这里）
  if (statusFilter.value !== undefined && statusFilter.value !== null) {
    list = list.filter((t) => t.status === statusFilter.value)
  }

  // 只看我提交的
  if (onlyMine.value) {
    list = list.filter((t) => t.submitterId === auth.user?.id)
  }

  return list
})

// 当前页要显示的数据（客户端分页）
const pageRecords = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filtered.value.slice(start, start + pageSize.value)
})

// 删除工单：先弹确认框，确认后再调接口
function handleDelete(row: Ticket) {
  Modal.confirm({
    title: '删除确认',
    content: `确定删除工单「${row.title}」吗？`,
    okText: '删除',
    cancelText: '取消',
    okButtonProps: { danger: true },
    onOk: async () => {
      await deleteTicket(row.id)
      message.success('删除成功')
      // 从内存里移除，避免重新请求
      allTickets.value = allTickets.value.filter((t) => t.id !== row.id)
    },
  })
}
</script>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 12px;
}
.title-cell {
  color: #2b2350;
  font-weight: 500;
}
.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
