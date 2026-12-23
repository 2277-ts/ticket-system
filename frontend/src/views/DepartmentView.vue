<!-- ============ 部门管理页 ============ -->
<template>
  <a-card :bordered="false">
    <div class="toolbar">
      <a-button type="primary" @click="openDialog('add')">
        <template #icon><PlusOutlined /></template>
        新增部门
      </a-button>
    </div>

    <a-table :columns="columns" :data-source="departments" :pagination="false" row-key="id" size="middle">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'parent'">
          {{ parentName(record.parentId) }}
        </template>
        <template v-else-if="column.key === 'leader'">
          {{ dict.userName(record.leaderId) }}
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

    <a-modal v-model:open="dialogVisible" :title="isEdit ? '编辑部门' : '新增部门'" :width="460" :footer="null">
      <a-form ref="formRef" :model="form" :rules="rules" :label-col="{ flex: '80px' }">
        <a-form-item label="部门名称" name="name">
          <a-input v-model:value="form.name" placeholder="部门名称" />
        </a-form-item>
        <a-form-item label="上级部门">
          <a-select v-model:value="form.parentId" placeholder="无（顶级部门）" allow-clear style="width: 100%">
            <a-select-option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="负责人">
          <a-select v-model:value="form.leaderId" placeholder="选择负责人" allow-clear style="width: 100%">
            <a-select-option v-for="u in dict.users" :key="u.id" :value="u.id">{{ u.realName || u.username }}</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="排序">
          <a-input-number v-model:value="form.sortId" :min="0" />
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
import { getDepartmentPage, saveDepartment, updateDepartment, deleteDepartment } from '@/api/department'
import { useDictStore } from '@/stores/dict'
import { ENABLE_STATUS } from '@/constants'
import type { Department } from '@/types'

const dict = useDictStore()

const departments = ref<Department[]>([])
const dialogVisible = ref(false)
const saving = ref(false)
const isEdit = computed(() => !!form.id)

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
  { title: '部门名称', dataIndex: 'name', key: 'name', minWidth: 160 },
  { title: '上级部门', dataIndex: 'parentId', key: 'parent', width: 140 },
  { title: '负责人', dataIndex: 'leaderId', key: 'leader', width: 120 },
  { title: '排序', dataIndex: 'sortId', key: 'sortId', width: 80 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 90 },
  { title: '操作', key: 'action', width: 130, fixed: 'right' as const },
]

const form = reactive({
  id: 0,
  name: '',
  parentId: undefined as number | undefined,
  leaderId: undefined as number | undefined,
  sortId: 0,
  status: 1,
})

const rules = {
  name: [{ required: true, message: '请输入部门名称', trigger: 'blur' }],
}

const formRef = ref<FormInstance>()

onMounted(async () => {
  await Promise.all([loadData(), dict.loadAll()])
})

async function loadData() {
  const res = await getDepartmentPage({ pageNum: 1, pageSize: 100 })
  departments.value = res.records
}

// 上级部门名字（选自己的时候排除，这里简单处理，找不到返回"-"）
function parentName(id?: number | null) {
  if (!id) return '无'
  return departments.value.find((d) => d.id === id)?.name ?? '-'
}

function openDialog(mode: 'add' | 'edit', row?: Department) {
  if (mode === 'add') {
    Object.assign(form, { id: 0, name: '', parentId: undefined, leaderId: undefined, sortId: 0, status: 1 })
  } else if (row) {
    Object.assign(form, {
      id: row.id,
      name: row.name,
      parentId: row.parentId,
      leaderId: row.leaderId,
      sortId: row.sortId,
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
      await updateDepartment({ ...form })
      message.success('修改成功')
    } else {
      await saveDepartment({ ...form })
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

function handleDelete(row: Department) {
  Modal.confirm({
    title: '删除确认',
    content: `确定删除部门「${row.name}」吗？`,
    okText: '删除',
    cancelText: '取消',
    okButtonProps: { danger: true },
    onOk: async () => {
      await deleteDepartment(row.id)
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
