<!-- ============ 忘记密码页 ============
输入用户名 + 新密码，直接重置密码（不需要旧密码）。
对应后端：POST /user/forget -->

<template>
  <div class="forget-page">
    <div class="forget-card">
      <div class="card-head">
        <div class="logo-emoji">🔑</div>
        <h2 class="title">重置密码</h2>
        <p class="desc">输入用户名和新密码即可重置，重置后请用新密码登录</p>
      </div>

      <a-form :model="form" :rules="rules" @finish="handleSubmit">
        <a-form-item name="username">
          <a-input v-model:value="form.username" size="large" placeholder="你的登录用户名">
            <template #prefix><UserOutlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item name="newPassword">
          <a-input-password v-model:value="form.newPassword" size="large" placeholder="新密码（至少6位）">
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>
        <a-form-item name="confirmPassword">
          <a-input-password v-model:value="form.confirmPassword" size="large" placeholder="再输一遍新密码">
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" size="large" block :loading="loading">
            确认重置
          </a-button>
        </a-form-item>
      </a-form>

      <div class="back-link">
        <router-link to="/login">← 返回登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { forgetPassword } from '@/api/auth'

const router = useRouter()

const form = reactive({
  username: '',
  newPassword: '',
  confirmPassword: '',
})

// 自定义校验：两次输入的新密码要一致
const validateConfirm = async (_rule: any, value: string) => {
  if (value !== form.newPassword) {
    throw new Error('两次输入的密码不一致')
  }
}

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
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

async function handleSubmit() {
  loading.value = true
  try {
    // 调后端重置密码接口
    await forgetPassword({ username: form.username, newPassword: form.newPassword })
    message.success('密码已重置，请用新密码登录')
    router.push('/login')
  } catch (e) {
    // 失败提示（如用户名不存在）已由拦截器弹出
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.forget-page {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #5b2bb5 0%, #722ed1 35%, #a97beb 70%, #13c2c2 130%);
  overflow: hidden;
}
.forget-page::before,
.forget-page::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.5;
}
.forget-page::before {
  width: 300px;
  height: 300px;
  background: #ff7a45;
  top: -90px;
  right: -70px;
}
.forget-page::after {
  width: 260px;
  height: 260px;
  background: #13c2c2;
  bottom: -80px;
  left: -90px;
}
.forget-card {
  position: relative;
  z-index: 1;
  width: 420px;
  padding: 32px 34px 22px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 18px;
  box-shadow: 0 12px 40px rgba(43, 33, 80, 0.25);
}
.card-head {
  text-align: center;
  margin-bottom: 24px;
}
.logo-emoji {
  font-size: 40px;
  margin-bottom: 6px;
}
.title {
  margin: 0;
  color: #2b2350;
}
.desc {
  text-align: center;
  color: #8a84b2;
  font-size: 13px;
  margin: 8px 0 0;
}
.back-link {
  text-align: center;
  font-size: 14px;
  margin-top: 6px;
}
.back-link a {
  color: #722ed1;
  text-decoration: none;
}
</style>
