<!-- ============ 工单详情页 ============
包含三块：
 1. 工单信息 + 状态操作按钮（指派/解决/驳回/挂起/关闭）
 2. 评论列表 + 发评论
 3. 对处理人的评价

状态流转约定（见 constants）：
 0待处理 → 指派 → 1处理中 → 解决 → 2已解决 → 关闭 → 5已关闭
         ↘ 驳回 → 3已驳回 → 重新处理 → 1处理中
         ↘ 挂起 → 4已挂起 → 恢复处理 → 1处理中
 已解决/已驳回/已挂起 都可以直接关闭 -->

<template>
  <div v-if="ticket">
    <!-- ===== 1. 工单信息 ===== -->
    <a-card class="detail-card">
      <template #title>
        <div class="card-header">
          <span class="title">#{{ ticket.id }} {{ ticket.title }}</span>
          <StatusTag :status="ticket.status" />
        </div>
      </template>

      <a-descriptions :column="2" bordered :size="'small'">
        <a-descriptions-item label="工单类型">{{ dict.ticketTypeName(ticket.ticketTypeId) }}</a-descriptions-item>
        <a-descriptions-item label="优先级">{{ dict.priorityName(ticket.priorityId) }}</a-descriptions-item>
        <a-descriptions-item label="所属部门">{{ dict.departmentName(ticket.departmentId) }}</a-descriptions-item>
        <a-descriptions-item label="提交人">{{ dict.userName(ticket.submitterId) }}</a-descriptions-item>
        <a-descriptions-item label="处理人">{{ dict.userName(ticket.assigneeId) }}</a-descriptions-item>
        <a-descriptions-item label="创建时间">{{ formatDateTime(ticket.createTime) }}</a-descriptions-item>
        <a-descriptions-item label="指派时间">{{ formatDateTime(ticket.assignedTime) }}</a-descriptions-item>
        <a-descriptions-item label="解决时间">{{ formatDateTime(ticket.resolveTime) }}</a-descriptions-item>
        <a-descriptions-item label="关闭时间">{{ formatDateTime(ticket.closedTime) }}</a-descriptions-item>
        <a-descriptions-item label="详细描述" :span="2">{{ ticket.description }}</a-descriptions-item>
        <a-descriptions-item v-if="ticket.resolveNote" label="解决备注" :span="2">{{ ticket.resolveNote }}</a-descriptions-item>
        <a-descriptions-item v-if="ticket.rejectReason" label="驳回原因" :span="2">{{ ticket.rejectReason }}</a-descriptions-item>
        <a-descriptions-item v-if="ticket.suspendReason" label="挂起原因" :span="2">{{ ticket.suspendReason }}</a-descriptions-item>
      </a-descriptions>

      <!-- 状态操作按钮：根据当前状态显示（不同状态用不同颜色，活泼一点） -->
      <div class="actions">
        <a-button
          v-for="act in actions"
          :key="act.label"
          class="action-btn"
          :style="{ background: act.color, borderColor: act.color }"
          @click="openDialog(act.mode)"
        >
          {{ act.label }}
        </a-button>
      </div>
    </a-card>

    <!-- ===== 2. 评论 ===== -->
    <a-card class="detail-card" title="评论">
      <!-- 发评论 -->
      <div class="comment-input">
        <a-textarea v-model:value="newComment" :rows="2" placeholder="写点评论..." />
        <a-button type="primary" style="margin-top: 8px" @click="addComment">
          <template #icon><SendOutlined /></template>
          发表评论
        </a-button>
      </div>

      <!-- 评论列表 -->
      <div v-for="c in comments" :key="c.id" class="comment-item">
        <div class="comment-meta">
          <b>{{ dict.userName(c.userId) }}</b>
          <span class="comment-time">{{ formatDateTime(c.createTime) }}</span>
        </div>
        <div class="comment-content">{{ c.content }}</div>
      </div>
      <a-empty v-if="comments.length === 0" description="暂无评论" />
    </a-card>

    <!-- ===== 3. 评价 ===== -->
    <a-card class="detail-card" title="对处理人的评价">
      <div v-if="ticket.assigneeId">
        <div class="evaluation-input">
          <a-rate v-model:value="evalScore" />
          <a-textarea v-model:value="evalContent" :rows="2" placeholder="评价内容（选填）" style="margin-top: 8px" />
          <a-button type="primary" style="margin-top: 8px" @click="submitEvaluation">提交评价</a-button>
        </div>

        <a-divider />

        <div v-for="e in evaluations" :key="e.id" class="comment-item">
          <div class="comment-meta">
            <b>{{ dict.userName(e.evaluationId) }}</b>
            <span class="comment-time">{{ formatDateTime(e.createTime) }}</span>
          </div>
          <div>
            <a-rate :value="e.score" disabled />
            <div>{{ e.content }}</div>
          </div>
        </div>
        <a-empty v-if="evaluations.length === 0" description="暂无评价" />
      </div>
      <a-alert v-else type="info" message="该工单还没有指派处理人，无法评价" />
    </a-card>

    <!-- ===== 状态操作弹窗（指派/解决/驳回/挂起 共用一个）=====
    用自定义 footer 自己控制"确定"按钮的关闭时机（校验不通过就不关） -->
    <a-modal v-model:open="dialogVisible" :title="dialogTitle" :width="460" :footer="null">
      <div class="dialog-body">
        <!-- 指派时：需要选择处理人 -->
        <div v-if="dialogMode === 'assign'" class="assign-item">
          <div class="assign-label">处理人</div>
          <a-select v-model:value="assigneeId" placeholder="选择处理人" style="width: 100%">
            <a-select-option v-for="u in dict.users" :key="u.id" :value="u.id">
              {{ u.realName || u.username }}
            </a-select-option>
          </a-select>
        </div>

        <!-- 填备注/原因 -->
        <a-textarea v-model:value="dialogNote" :rows="3" :placeholder="notePlaceholder" />
      </div>

      <template #footer>
        <a-space>
          <a-button @click="dialogVisible = false">取消</a-button>
          <a-button type="primary" :loading="actionLoading" @click="confirmAction">确定</a-button>
        </a-space>
      </template>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { message } from 'ant-design-vue'
import StatusTag from '@/components/StatusTag.vue'
import { getTicketById, updateTicket } from '@/api/ticket'
import { getAllComments, saveComment } from '@/api/comment'
import { getAllEvaluations, saveEvaluation } from '@/api/evaluation'
import { useDictStore } from '@/stores/dict'
import { useAuthStore } from '@/stores/auth'
import { formatDateTime } from '@/utils/format'
import type { Ticket, Comment, Evaluation } from '@/types'

const route = useRoute()
const dict = useDictStore()
const auth = useAuthStore()
const ticketId = Number(route.params.id)

const ticket = ref<Ticket | null>(null)
const comments = ref<Comment[]>([])
const evaluations = ref<Evaluation[]>([])

// ---- 加载数据 ----
async function loadAll() {
  await dict.loadAll()
  ticket.value = await getTicketById(ticketId)
  // 后端没有按工单查评论/评价的接口，全量拉取后自己过滤
  const [allC, allE] = await Promise.all([getAllComments(), getAllEvaluations()])
  comments.value = allC.filter((c) => c.ticketId === ticketId)
  evaluations.value = allE.filter((e) => e.ticketId === ticketId)
}

onMounted(loadAll)

// ---- 状态操作按钮 ----
// 根据当前状态，决定显示哪些操作按钮（color 是按钮底色，活泼配色）
const actions = computed(() => {
  const s = ticket.value?.status
  const list: { label: string; mode: string; color: string }[] = []

  if (s === 0) {
    // 待处理：可以指派、驳回、挂起
    list.push({ label: '指派处理人', mode: 'assign', color: '#722ED1' })
    list.push({ label: '驳回', mode: 'reject', color: '#FF4D4F' })
    list.push({ label: '挂起', mode: 'suspend', color: '#FF7A45' })
  } else if (s === 1) {
    // 处理中：可以解决、驳回、挂起
    list.push({ label: '标记已解决', mode: 'resolve', color: '#13C2C2' })
    list.push({ label: '驳回', mode: 'reject', color: '#FF4D4F' })
    list.push({ label: '挂起', mode: 'suspend', color: '#FF7A45' })
  } else if (s === 2) {
    // 已解决：关闭 / 重新打开
    list.push({ label: '关闭工单', mode: 'close', color: '#8A84B2' })
    list.push({ label: '重新打开', mode: 'reopen', color: '#FF7A45' })
  } else if (s === 3 || s === 4) {
    // 已驳回 / 已挂起：重新处理 / 关闭
    list.push({ label: '重新处理', mode: 'reopen', color: '#722ED1' })
    list.push({ label: '关闭工单', mode: 'close', color: '#8A84B2' })
  }
  // 已关闭：不显示任何操作
  return list
})

// ---- 状态操作弹窗 ----
const dialogVisible = ref(false)
const dialogMode = ref('assign')
const dialogNote = ref('')
const assigneeId = ref<number | undefined>()
const actionLoading = ref(false)

const dialogTitle = computed(() => {
  const map: Record<string, string> = {
    assign: '指派处理人',
    resolve: '标记已解决',
    reject: '驳回工单',
    suspend: '挂起工单',
  }
  return map[dialogMode.value] ?? '操作'
})

// 备注输入框的提示文字，根据操作类型变化
const notePlaceholder = computed(() => {
  const m = dialogMode.value
  if (m === 'resolve') return '解决备注（必填）'
  if (m === 'reject') return '驳回原因（必填）'
  if (m === 'suspend') return '挂起原因（必填）'
  return '备注（选填）'
})

function openDialog(mode: string) {
  dialogMode.value = mode
  dialogNote.value = ''
  dialogVisible.value = true
}

// 弹窗点"确定"（用自定义 footer，所以关闭时机自己控制）
async function confirmAction() {
  const mode = dialogMode.value
  // 需要填备注的操作，检查必填
  if (['resolve', 'reject', 'suspend'].includes(mode) && !dialogNote.value.trim()) {
    message.warning('请填写原因或备注')
    return
  }
  if (mode === 'assign' && !assigneeId.value) {
    message.warning('请选择处理人')
    return
  }

  actionLoading.value = true
  try {
    // 根据操作模式，构造要更新到后端的字段
    const patch: Partial<Ticket> = { id: ticket.value!.id }
    const now = new Date().toISOString().slice(0, 19) // 当前时间，格式对齐后端

    if (mode === 'assign') {
      patch.status = 1
      patch.assigneeId = assigneeId.value
      patch.assignedTime = now
    } else if (mode === 'resolve') {
      patch.status = 2
      patch.resolveNote = dialogNote.value.trim()
      patch.resolveTime = now
    } else if (mode === 'reject') {
      patch.status = 3
      patch.rejectReason = dialogNote.value.trim()
    } else if (mode === 'suspend') {
      patch.status = 4
      patch.suspendReason = dialogNote.value.trim()
    } else if (mode === 'close') {
      patch.status = 5
      patch.closedTime = now
    } else if (mode === 'reopen') {
      patch.status = 1
    }

    await updateTicket(patch)
    message.success('操作成功')
    dialogVisible.value = false
    await loadAll() // 刷新工单详情
  } catch (e) {
    // 失败：拦截器已提示，弹窗保持打开让用户重试
  } finally {
    actionLoading.value = false
  }
}

// ---- 评论 ----
const newComment = ref('')

async function addComment() {
  if (!newComment.value.trim()) {
    message.warning('评论内容不能为空')
    return
  }
  await saveComment({ ticketId, userId: auth.user?.id, content: newComment.value.trim() })
  message.success('评论成功')
  newComment.value = ''
  // 重新拉取评论列表
  const allC = await getAllComments()
  comments.value = allC.filter((c) => c.ticketId === ticketId)
}

// ---- 评价 ----
const evalScore = ref(0)
const evalContent = ref('')

async function submitEvaluation() {
  if (evalScore.value === 0) {
    message.warning('请先打分')
    return
  }
  await saveEvaluation({
    ticketId,
    evaluationId: auth.user?.id,
    targetUserId: ticket.value?.assigneeId,
    score: evalScore.value,
    content: evalContent.value,
  })
  message.success('评价成功')
  evalScore.value = 0
  evalContent.value = ''
  const allE = await getAllEvaluations()
  evaluations.value = allE.filter((e) => e.ticketId === ticketId)
}
</script>

<style scoped>
.detail-card {
  margin-bottom: 16px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-header .title {
  font-weight: bold;
  font-size: 16px;
  color: #2b2350;
}
.actions {
  margin-top: 16px;
}
.action-btn {
  color: #fff;
  margin-right: 10px;
}
.comment-input {
  margin-bottom: 16px;
}
.comment-item {
  padding: 12px 0;
  border-bottom: 1px dashed #eee;
}
.comment-meta {
  margin-bottom: 4px;
}
.comment-time {
  margin-left: 12px;
  color: #999;
  font-size: 12px;
}
.comment-content {
  color: #333;
}
.evaluation-input {
  max-width: 480px;
}
.dialog-body {
  padding: 4px 2px;
}
.assign-item {
  margin-bottom: 12px;
}
.assign-label {
  margin-bottom: 6px;
  color: #666;
  font-size: 13px;
}
</style>
