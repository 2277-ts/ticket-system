<!-- ============ 优先级管理页 ============ -->
<template>
  <a-card :bordered="false">
    <div class="toolbar">
      <a-button type="primary" @click="openDialog('add')">
        <template #icon><PlusOutlined /></template>
        新增优先级
      </a-button>
    </div>

    <a-table :columns="columns" :data-source="priorities" :pagination="false" row-key="id" size="middle">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'color'">
          <span :style="{ color: record.color, fontWeight: 'bold' }">■</span>
          {{ record.color }}
        </template>
        <template v-else-if="column.key === 'status'">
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

    <a-modal v-model:open="dialogVisible" :title="isEdit ? '编辑优先级' : '新增优先级'" :width="460" :footer="null">
      <a-form ref="formRef" :model="form" :rules="rules" :label-col="{ flex: '150px' }">
        <a-form-item label="优先级名称" name="name">
          <a-input v-model:value="form.name" placeholder="如：紧急、高、中、低" />
        </a-form-item>
        <a-form-item label="等级(越小越紧急)" name="level">
          <a-input-number v-model:value="form.level" :min="1" :max="10" />
        </a-form-item>
        <a-form-item label="颜色">
          <!-- antdv 4.2 没有 ColorPicker，用原生颜色选择器代替 -->
          <div class="color-row">
            <input type="color" v-model="form.color" class="color-input" />
            <span class="color-hex">{{ form.color }}</span>
          </div>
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
import { getPriorityPage, savePriority, updatePriority, deletePriority } from '@/api/priority'
import { useDictStore } from '@/stores/dict'
import { ENABLE_STATUS } from '@/constants'
import type { Priority } from '@/types'

const dict = useDictStore()

const priorities = ref<Priority[]>([])
const dialogVisible = ref(false)
const saving = ref(false)
const isEdit = computed(() => !!form.id)

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
  { title: '优先级', dataIndex: 'name', key: 'name', minWidth: 120 },
  { title: '等级(越小越紧急)', dataIndex: 'level', key: 'level', width: 140 },
  { title: '颜色', dataIndex: 'color', key: 'color', width: 100 },
  { title: '排序', dataIndex: 'sortOrder', key: 'sortOrder', width: 80 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 90 },
  { title: '操作', key: 'action', width: 130, fixed: 'right' as const },
]

const form = reactive({
  id: 0,
  name: '',
  level: 3,
  color: '#722ED1',
  sortOrder: 0,
  status: 1,
})

const rules = {
  name: [{ required: true, message: '请输入优先级名称', trigger: 'blur' }],
  level: [{ required: true, message: '请输入等级', trigger: 'change' }],
}

const formRef = ref<FormInstance>()

onMounted(async () => {
  await Promise.all([loadData(), dict.loadAll()])
})

async function loadData() {
  const res = await getPriorityPage({ pageNum: 1, pageSize: 100 })
  priorities.value = res.records
}

function openDialog(mode: 'add' | 'edit', row?: Priority) {
  if (mode === 'add') {
    Object.assign(form, { id: 0, name: '', level: 3, color: '#722ED1', sortOrder: 0, status: 1 })
  } else if (row) {
    Object.assign(form, {
      id: row.id,
      name: row.name,
      level: row.level,
      color: row.color ?? '#722ED1',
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
      await updatePriority({ ...form })
      message.success('修改成功')
    } else {
      await savePriority({ ...form })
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

function handleDelete(row: Priority) {
  Modal.confirm({
    title: '删除确认',
    content: `确定删除优先级「${row.name}」吗？`,
    okText: '删除',
    cancelText: '取消',
    okButtonProps: { danger: true },
    onOk: async () => {
      await deletePriority(row.id)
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
.color-row {
  display: flex;
  align-items: center;
}
.color-input {
  width: 48px;
  height: 32px;
  padding: 0;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: none;
  cursor: pointer;
}
.color-hex {
  margin-left: 10px;
  color: #8a84b2;
  font-family: Consolas, monospace;
}
</style>
