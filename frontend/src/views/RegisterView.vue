<!-- ============ 注册页 ============ -->
<template>
  <div class="register-page">
    <div class="register-card">
      <h2 class="title">注册账号</h2>
      <p class="subtitle">填写以下信息，创建你的账号</p>

      <a-form :model="form" :rules="rules" :label-col="{ flex: '80px' }" @finish="handleRegister">
        <a-form-item label="用户名" name="username">
          <a-input v-model:value="form.username" placeholder="登录用的用户名" />
        </a-form-item>
        <a-form-item label="真实姓名" name="realName">
          <a-input v-model:value="form.realName" placeholder="你的姓名" />
        </a-form-item>
        <a-form-item label="密码" name="password">
          <a-input-password v-model:value="form.password" placeholder="至少6位" />
        </a-form-item>
        <a-form-item label="确认密码" name="confirmPassword">
          <a-input-password v-model:value="form.confirmPassword" placeholder="再输一遍密码" />
        </a-form-item>
        <a-form-item label="手机号" name="phone">
          <a-input v-model:value="form.phone" placeholder="选填" />
        </a-form-item>
        <a-form-item label="邮箱" name="email">
          <a-input v-model:value="form.email" placeholder="选填" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" class="submit-btn" :loading="loading">
            注册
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
import { register } from '@/api/auth'

const router = useRouter()

const form = reactive({
  username: '',
  realName: '',
  password: '',
  confirmPassword: '',
  phone: '',
  email: '',
})

// 自定义校验：两次密码要一致（antdv 用 promise 风格，不通过就 throw）
const validateConfirm = async (_rule: any, value: string) => {
  if (value !== form.password) {
    throw new Error('两次输入的密码不一致')
  }
}

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  realName: [{ required: true, message: '请输入真实姓名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: validateConfirm, trigger: 'blur' },
  ],
}

const loading = ref(false)

async function handleRegister() {
  loading.value = true
  try {
    // 只把后端需要的字段传过去（去掉 confirmPassword）
    await register({
      username: form.username,
      realName: form.realName,
      password: form.password,
      phone: form.phone,
      email: form.email,
    })
    message.success('注册成功，请登录')
    router.push('/login')
  } catch (e) {
    // 失败提示已在拦截器里弹出
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register-page {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #5b2bb5 0%, #722ed1 35%, #a97beb 70%, #13c2c2 130%);
  overflow: hidden;
}
.register-page::before,
.register-page::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.5;
}
.register-page::before {
  width: 300px;
  height: 300px;
  background: #ff7a45;
  top: -90px;
  right: -70px;
}
.register-page::after {
  width: 260px;
  height: 260px;
  background: #13c2c2;
  bottom: -80px;
  left: -90px;
}
.register-card {
  position: relative;
  z-index: 1;
  width: 440px;
  padding: 30px 34px 22px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 18px;
  box-shadow: 0 12px 40px rgba(43, 33, 80, 0.25);
}
.title {
  text-align: center;
  margin: 0;
  color: #2b2350;
}
.subtitle {
  text-align: center;
  color: #8a84b2;
  font-size: 13px;
  margin: 6px 0 20px;
}
.submit-btn {
  width: 100%;
  margin-top: 4px;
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
