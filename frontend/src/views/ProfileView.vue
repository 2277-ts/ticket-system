<!-- ============ 个人中心 ============
显示当前登录用户信息 + 我的工单统计 + 修改密码。 -->

<template>
  <!-- 我的工单统计（按我提交的工单统计）：三张彩色小卡 -->
  <a-row :gutter="[16, 16]" class="stat-row">
    <a-col :span="8" v-for="item in myTicketStats" :key="item.label">
      <div class="stat-box" :style="{ background: item.bg }">
        <div class="stat-value">{{ item.value }}</div>
        <div class="stat-label">{{ item.label }}</div>
      </div>
    </a-col>
  </a-row>

  <a-row :gutter="16" class="info-row">
    <!-- 基本信息 -->
    <a-col :span="10">
      <a-card :bordered="false" title="我的信息">
        <a-descriptions :column="1" bordered :size="'small'">
          <a-descriptions-item label="用户名">{{ auth.user?.username }}</a-descriptions-item>
          <a-descriptions-item label="真实姓名">{{ auth.user?.realName }}</a-descriptions-item>
          <a-descriptions-item label="手机号">{{ auth.user?.phone || '-' }}</a-descriptions-item>
          <a-descriptions-item label="邮箱">{{ auth.user?.email || '-' }}</a-descriptions-item>
          <a-descriptions-item label="部门">{{ dict.departmentName(auth.user?.departmentId) }}</a-descriptions-item>
          <a-descriptions-item label="角色">{{ USER_ROLE[auth.user?.role ?? -1] ?? '-' }}</a-descriptions-item>
        </a-descriptions>
      </a-card>
    </a-col>

    <!-- 修改密码 -->
    <a-col :span="14">
      <a-card :bordered="false" title="修改密码">
        <a-form :model="form" :rules="rules" :label-col="{ flex: '100px' }" style="max-width: 460px" @finish="handleSubmit">
          <a-form-item label="旧密码" name="oldPassword">
            <a-input-password v-model:value="form.oldPassword" placeholder="请输入旧密码" />
          </a-form-item>
          <a-form-item label="新密码" name="newPassword">
            <a-input-password v-model:value="form.newPassword" placeholder="至少6位" />
          </a-form-item>
          <a-form-item label="确认新密码" name="confirmPassword">
            <a-input-password v-model:value="form.confirmPassword" placeholder="再输一遍新密码" />
          </a-form-item>
          <a-form-item>
            <a-button type="primary" html-type="submit" :loading="loading">确认修改</a-button>
          </a-form-item>
        </a-form>
      </a-card>
    </a-col>
  </a-row>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { updatePassword } from '@/api/auth'
import { getTicketPage } from '@/api/ticket'
import { useAuthStore } from '@/stores/auth'
import { useDictStore } from '@/stores/dict'
import { USER_ROLE } from '@/constants'
import type { Ticket } from '@/types'

const auth = useAuthStore()
const dict = useDictStore()

// 我提交的全部工单（后端没有按提交人查询的接口，拉第一页自己过滤）
const myTickets = ref<Ticket[]>([])

// 我的工单统计：分成 未完成 / 进行中 / 已完成 三档（bg 是渐变底色）
const myTicketStats = computed(() => {
  const count = (pred: (t: Ticket) => boolean) => myTickets.value.filter(pred).length
  return [
    { label: '未完成', value: count((t) => [0, 3, 4].includes(t.status)), bg: 'linear-gradient(135deg, #FF7A45, #FFA36B)' },
    { label: '进行中', value: count((t) => t.status === 1), bg: 'linear-gradient(135deg, #722ED1, #B37FEB)' },
    { label: '已完成', value: count((t) => [2, 5].includes(t.status)), bg: 'linear-gradient(135deg, #13C2C2, #5FDEDE)' },
  ]
})

const form = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

// 自定义校验：两次输入的新密码要一致
const validateConfirm = async (_rule: any, value: string) => {
  if (value !== form.newPassword) {
    throw new Error('两次输入的新密码不一致')
  }
}

const rules = {
  oldPassword: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    { validator: validateConfirm, trigger: 'blur' },
  ],
}

const loading = ref(false)

onMounted(async () => {
  dict.loadAll() // 部门名需要字典
  // 拉取工单用于统计
  try {
    const res = await getTicketPage({ pageNum: 1, pageSize: 200 })
    // 只统计我提交的工单
    myTickets.value = res.records.filter((t) => t.submitterId === auth.user?.id)
  } catch (e) {
    // 失败提示已由拦截器弹出
  }
})

async function handleSubmit() {
  // @finish 触发说明校验已通过
  loading.value = true
  try {
    // 后端：PUT /user/password，body 是 { username, oldPassword, newPassword }
    await updatePassword({
      username: auth.user?.username ?? '',
      oldPassword: form.oldPassword,
      newPassword: form.newPassword,
    })
    message.success('密码修改成功，请重新登录')
    // 改完密码强制退出，让用户重新登录
    auth.clearUser()
    window.location.href = '/login'
  } catch (e) {
    // 失败提示已在拦截器弹出
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.stat-row {
  margin-bottom: 16px;
}
.stat-box {
  text-align: center;
  padding: 18px 0;
  border-radius: 14px;
  color: #fff;
  box-shadow: 0 6px 18px rgba(43, 33, 80, 0.12);
}
.stat-value {
  font-size: 30px;
  font-weight: bold;
}
.stat-label {
  color: rgba(255, 255, 255, 0.88);
  margin-top: 4px;
}
.info-row {
  margin-top: 16px;
}
</style>
