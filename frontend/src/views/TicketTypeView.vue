<!-- ============ 工单类型管理页 ============ -->
<template>
  <a-card :bordered="false">
    <div class="toolbar">
      <a-button type="primary" @click="openDialog('add')">
        <template #icon><PlusOutlined /></template>
        新增类型
      </a-button>
    </div>

    <a-table :columns="columns" :data-source="types" :pagination="false" row-key="id" size="middle">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <a-tag :color="ENABLE_STATUS[record.status]?.type ?? 'default'" :bordered="false">
            {{ ENABLE_STATUS[record.status]?.text ?? '-' }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" size="small" @click="openDialog('edit', record)">编辑</a-button>
            <a-button type="link" size="small" danger @click="handleDelete(record)">删除</a-button>
          </a-space>
        </template>
      </template>
    </a-table>

    <a-modal v-model:open="dialogVisible" :title="isEdit ? '编辑类型' : '新增类型'" :width="460" :footer="null">
      <a-form ref="formRef" :model="form" :rules="rules" :label-col="{ flex: '80px' }">
        <a-form-item label="类型名称" name="name">
          <a-input v-model:value="form.name" placeholder="如：硬件故障、软件问题" />
        </a-form-item>
        <a-form-item label="描述">
          <a-textarea v-model:value="form.description" :rows="2" placeholder="选填" />
        </a-form-item>
        <a-form-item label="排序">
          <a-input-number v-model:value="form.sortOrder" :min="0" />
        </a-form-item>
        <a-form-item label="状态">
          <a-radio-group v-model:value="form.status">
            <a-radio :value="1">启用</a-radio>
            <a-radio :value="0">禁用</a-radio>
          </a-radio-group>
        </a-form-item>
      </a-form>
      <template #footer>
        <a-space>
          <a-button @click="dialogVisible = false">取消</a-button>
          <a-button type="primary" :loading="saving" @click="handleSave">保存</a-button>
        </a-space>
      </template>
    </a-modal>
  </a-card>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { Modal, message } from 'ant-design-vue'
import type { FormInstance } from 'ant-design-vue/es/form/Form'
import { getTicketTypePage, saveTicketType, updateTicketType, deleteTicketType } from '@/api/ticketType'
import { useDictStore } from '@/stores/dict'
import { ENABLE_STATUS } from '@/constants'
import type { TicketType } from '@/types'

const dict = useDictStore()

const types = ref<TicketType[]>([])
const dialogVisible = ref(false)
const saving = ref(false)
const isEdit = computed(() => !!form.id)

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
  { title: '类型名称', dataIndex: 'name', key: 'name', minWidth: 140 },
  { title: '描述', dataIndex: 'description', key: 'description', minWidth: 220, ellipsis: true },
  { title: '排序', dataIndex: 'sortOrder', key: 'sortOrder', width: 80 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 90 },
  { title: '操作', key: 'action', width: 130, fixed: 'right' as const },
]

const form = reactive({
  id: 0,
  name: '',
  description: '',
  sortOrder: 0,
  status: 1,
})

const rules = {
  name: [{ required: true, message: '请输入类型名称', trigger: 'blur' }],
}

const formRef = ref<FormInstance>()

onMounted(async () => {
  await Promise.all([loadData(), dict.loadAll()])
})

async function loadData() {
  const res = await getTicketTypePage({ pageNum: 1, pageSize: 100 })
  types.value = res.records
}

function openDialog(mode: 'add' | 'edit', row?: TicketType) {
  if (mode === 'add') {
    Object.assign(form, { id: 0, name: '', description: '', sortOrder: 0, status: 1 })
  } else if (row) {
    Object.assign(form, {
      id: row.id,
      name: row.name,
      description: row.description ?? '',
      sortOrder: row.sortOrder ?? 0,
      status: row.status,
    })
  }
  dialogVisible.value = true
}

async function handleSave() {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  saving.value = true
  try {
    if (isEdit.value) {
      await updateTicketType({ ...form })
      message.success('修改成功')
    } else {
      await saveTicketType({ ...form })
      message.success('新增成功')
    }
    dialogVisible.value = false
    await loadData()
    dict.loadAll(true)
  } catch (e) {
    // 失败提示已在拦截器弹出
  } finally {
    saving.value = false
  }
}

function handleDelete(row: TicketType) {
  Modal.confirm({
    title: '删除确认',
    content: `确定删除类型「${row.name}」吗？`,
    okText: '删除',
    cancelText: '取消',
    okButtonProps: { danger: true },
    onOk: async () => {
      await deleteTicketType(row.id)
      message.success('删除成功')
      await loadData()
      dict.loadAll(true)
    },
  })
}
</script>

<style scoped>
.toolbar {
  margin-bottom: 16px;
}
</style>
