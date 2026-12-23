<!-- ============ 用户管理页 ============
表格展示用户 + 弹窗新增/编辑 + 删除。
部门名、角色、状态都用字典/常量翻译成文字。 -->

<template>
  <a-card :bordered="false">
    <!-- 顶部：新建按钮 -->
    <div class="toolbar">
      <a-button type="primary" @click="openDialog('add')">
        <template #icon><PlusOutlined /></template>
        新增用户
      </a-button>
    </div>

    <a-table :columns="columns" :data-source="users" :pagination="false" row-key="id" size="middle">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'department'">
          {{ dict.departmentName(record.departmentId) }}
        </template>
        <template v-else-if="column.key === 'role'">
          {{ USER_ROLE[record.role] ?? '-' }}
        </template>
        <template v-else-if="column.key === 'status'">
          <a-tag :color="ENABLE_STATUS[record.status]?.type ?? 'default'" :bordered="false">
            {{ ENABLE_STATUS[record.status]?.text ?? '-' }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'createTime'">
          {{ formatDateTime(record.createTime) }}
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" size="small" @click="openDialog('edit', record)">编辑</a-button>
            <a-button type="link" size="small" danger @click="handleDelete(record)">删除</a-button>
          </a-space>
        </template>
      </template>
    </a-table>

    <!-- 新增/编辑弹窗：自定义 footer，保存时先手动校验 -->
    <a-modal v-model:open="dialogVisible" :title="isEdit ? '编辑用户' : '新增用户'" :width="480" :footer="null">
      <a-form ref="formRef" :model="form" :rules="rules" :label-col="{ flex: '80px' }">
        <a-form-item label="用户名" name="username">
          <a-input v-model:value="form.username" :disabled="isEdit" placeholder="登录用户名" />
        </a-form-item>
        <a-form-item label="真实姓名" name="realName">
          <a-input v-model:value="form.realName" placeholder="姓名" />
        </a-form-item>
        <!-- 密码：只有新增时填。编辑时后端 updateById 不传 password 字段就不会改密码 -->
        <a-form-item v-if="!isEdit" label="密码" name="password">
          <a-input-password v-model:value="form.password" placeholder="初始密码" />
        </a-form-item>
        <a-form-item label="手机号">
          <a-input v-model:value="form.phone" placeholder="选填" />
        </a-form-item>
        <a-form-item label="邮箱">
          <a-input v-model:value="form.email" placeholder="选填" />
        </a-form-item>
        <a-form-item label="部门">
          <a-select v-model:value="form.departmentId" placeholder="选择部门" allow-clear style="width: 100%">
            <a-select-option v-for="d in dict.departments" :key="d.id" :value="d.id">{{ d.name }}</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="角色">
          <a-radio-group v-model:value="form.role">
            <a-radio :value="0">普通用户</a-radio>
            <a-radio :value="1">管理员</a-radio>
          </a-radio-group>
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
import { getUserPage, saveUser, updateUser, deleteUser } from '@/api/user'
import { useDictStore } from '@/stores/dict'
import { formatDateTime } from '@/utils/format'
import { USER_ROLE, ENABLE_STATUS } from '@/constants'
import type { User } from '@/types'

const dict = useDictStore()

const users = ref<User[]>([])
const dialogVisible = ref(false)
const saving = ref(false)
const isEdit = computed(() => !!form.id) // form 里有 id 就是编辑

// 表格列定义
const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
  { title: '用户名', dataIndex: 'username', key: 'username', width: 120 },
  { title: '真实姓名', dataIndex: 'realName', key: 'realName', width: 120 },
  { title: '手机号', dataIndex: 'phone', key: 'phone', width: 130 },
  { title: '邮箱', dataIndex: 'email', key: 'email', minWidth: 160, ellipsis: true },
  { title: '部门', dataIndex: 'departmentId', key: 'department', width: 120 },
  { title: '角色', dataIndex: 'role', key: 'role', width: 90 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 150 },
  { title: '操作', key: 'action', width: 130, fixed: 'right' as const },
]

// 弹窗里的表单
const form = reactive({
  id: 0,
  username: '',
  realName: '',
  password: '',
  phone: '',
  email: '',
  departmentId: undefined as number | undefined,
  role: 0,
  status: 1,
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  realName: [{ required: true, message: '请输入真实姓名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const formRef = ref<FormInstance>()

onMounted(async () => {
  await Promise.all([loadData(), dict.loadAll()])
})

async function loadData() {
  const res = await getUserPage({ pageNum: 1, pageSize: 100 })
  users.value = res.records
}

// 打开弹窗：add 清空表单，edit 填当前行数据
function openDialog(mode: 'add' | 'edit', row?: User) {
  if (mode === 'add') {
    Object.assign(form, { id: 0, username: '', realName: '', password: '', phone: '', email: '', departmentId: undefined, role: 0, status: 1 })
  } else if (row) {
    Object.assign(form, {
      id: row.id,
      username: row.username,
      realName: row.realName,
      password: '',
      phone: row.phone,
      email: row.email,
      departmentId: row.departmentId,
      role: row.role,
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
      // 编辑：不传 password（这样不会覆盖原密码）
      await updateUser({
        id: form.id,
        username: form.username,
        realName: form.realName,
        phone: form.phone,
        email: form.email,
        departmentId: form.departmentId,
        role: form.role,
        status: form.status,
      })
      message.success('修改成功')
    } else {
      await saveUser({ ...form })
      message.success('新增成功')
    }
    dialogVisible.value = false
    await loadData()
    dict.loadAll(true) // 用户列表变了，刷新字典缓存（姓名翻译要用）
  } catch (e) {
    // 失败提示已在拦截器弹出
  } finally {
    saving.value = false
  }
}

function handleDelete(row: User) {
  Modal.confirm({
    title: '删除确认',
    content: `确定删除用户「${row.username}」吗？`,
    okText: '删除',
    cancelText: '取消',
    okButtonProps: { danger: true },
    onOk: async () => {
      await deleteUser(row.id)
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
