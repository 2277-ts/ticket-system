<!-- ============ 新建 / 编辑工单 ============
一个组件干两件事：路由带 /:id 是编辑，否则是新建。
用 route.params.id 判断。 -->

<template>
  <a-card :title="isEdit ? '编辑工单' : '新建工单'" class="form-card">
    <a-form :model="form" :rules="rules" :label-col="{ flex: '90px' }" @finish="handleSubmit">
      <a-form-item label="标题" name="title">
        <a-input v-model:value="form.title" placeholder="一句话描述问题" />
      </a-form-item>

      <a-form-item label="详细描述" name="description">
        <a-textarea v-model:value="form.description" :rows="5" placeholder="问题的详细情况..." />
      </a-form-item>

      <a-form-item label="工单类型" name="ticketTypeId">
        <a-select v-model:value="form.ticketTypeId" placeholder="请选择类型" style="width: 100%">
          <a-select-option v-for="t in dict.ticketTypes" :key="t.id" :value="t.id">{{ t.name }}</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="优先级" name="priorityId">
        <a-select v-model:value="form.priorityId" placeholder="请选择优先级" style="width: 100%">
          <a-select-option v-for="p in dict.priorities" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="所属部门" name="departmentId">
        <a-select v-model:value="form.departmentId" placeholder="请选择部门" style="width: 100%">
          <a-select-option v-for="d in dict.departments" :key="d.id" :value="d.id">{{ d.name }}</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item>
        <a-space>
          <a-button type="primary" html-type="submit" :loading="loading">保存</a-button>
          <a-button @click="$router.back()">取消</a-button>
        </a-space>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { getTicketById, saveTicket, updateTicket } from '@/api/ticket'
import { useDictStore } from '@/stores/dict'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const dict = useDictStore()
const auth = useAuthStore()

// 路由里有没有 :id → 有就是编辑
const isEdit = computed(() => !!route.params.id)

const loading = ref(false)

// 表单数据
const form = reactive({
  title: '',
  description: '',
  ticketTypeId: undefined as number | undefined,
  priorityId: undefined as number | undefined,
  departmentId: undefined as number | undefined,
})

const rules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  description: [{ required: true, message: '请输入详细描述', trigger: 'blur' }],
  ticketTypeId: [{ required: true, message: '请选择工单类型', trigger: 'change' }],
  priorityId: [{ required: true, message: '请选择优先级', trigger: 'change' }],
  departmentId: [{ required: true, message: '请选择部门', trigger: 'change' }],
}

onMounted(async () => {
  // 字典选项（类型/优先级/部门）一次拉好
  await dict.loadAll()

  // 编辑模式：把原工单的数据填进表单
  if (isEdit.value) {
    const t = await getTicketById(Number(route.params.id))
    form.title = t.title
    form.description = t.description
    form.ticketTypeId = t.ticketTypeId
    form.priorityId = t.priorityId
    form.departmentId = t.departmentId
  }
})

async function handleSubmit() {
  // @finish 触发说明校验已通过
  loading.value = true
  try {
    if (isEdit.value) {
      // 编辑：带上原 id，调用修改接口
      await updateTicket({ ...form, id: Number(route.params.id) })
      message.success('修改成功')
      router.push(`/tickets/${route.params.id}`)
    } else {
      // 新建：提交人是当前登录用户，初始状态为 0（待处理）
      await saveTicket({ ...form, submitterId: auth.user?.id, status: 0 })
      message.success('创建成功')
      router.push('/tickets')
    }
  } catch (e) {
    // 失败提示已在拦截器弹出
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.form-card {
  max-width: 720px;
}
</style>
