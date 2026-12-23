<!-- ============ 登录页 ============ -->
<template>
  <div class="login-page">
    <div class="login-card">
      <div class="card-head">
        <div class="logo-emoji">🎫</div>
        <h2 class="title">工单管理系统</h2>
        <p class="subtitle">高效处理每一张工单</p>
      </div>

      <!-- a-form：校验通过后触发 @finish，不用手动 validate -->
      <a-form :model="form" :rules="rules" @finish="handleLogin">
        <a-form-item name="username">
          <a-input v-model:value="form.username" size="large" placeholder="请输入用户名">
            <template #prefix><UserOutlined /></template>
          </a-input>
        </a-form-item>

        <a-form-item name="password">
          <a-input-password v-model:value="form.password" size="large" placeholder="请输入密码" allow-clear>
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>

        <a-form-item>
          <a-button type="primary" html-type="submit" size="large" block :loading="loading" class="login-btn">
            登录
          </a-button>
        </a-form-item>
      </a-form>

      <!-- 底部：忘记密码 + 去注册 -->
      <div class="bottom-links">
        <router-link to="/forget-password">忘记密码？</router-link>
        <router-link to="/register">还没有账号？去注册</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

// 表单数据
const form = reactive({ username: '', password: '' })

// 表单校验规则
const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const loading = ref(false)

async function handleLogin() {
  // @finish 触发说明校验已通过，直接登录
  loading.value = true
  try {
    // 登录成功（返回用户对象并已存入 store），跳转工作台
    await auth.login(form.username, form.password)
    router.push('/dashboard')
  } catch (e) {
    // 失败：拦截器已弹出错误提示，这里什么都不用做
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  /* 薄荷紫罗兰大渐变背景 */
  background: linear-gradient(135deg, #5b2bb5 0%, #722ed1 35%, #a97beb 70%, #13c2c2 130%);
  overflow: hidden;
}
/* 背景装饰：两团柔和光斑，让页面更活泼 */
.login-page::before,
.login-page::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.55;
}
.login-page::before {
  width: 320px;
  height: 320px;
  background: #ff7a45;
  top: -100px;
  right: -80px;
}
.login-page::after {
  width: 280px;
  height: 280px;
  background: #13c2c2;
  bottom: -90px;
  left: -100px;
}
.login-card {
  position: relative;
  z-index: 1;
  width: 400px;
  padding: 36px 34px 26px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 18px;
  box-shadow: 0 12px 40px rgba(43, 33, 80, 0.25);
  backdrop-filter: blur(6px);
}
.card-head {
  text-align: center;
  margin-bottom: 26px;
}
.logo-emoji {
  font-size: 42px;
  margin-bottom: 8px;
}
.title {
  margin: 0;
  color: #2b2350;
  font-size: 22px;
  letter-spacing: 2px;
}
.subtitle {
  margin: 6px 0 0;
  color: #8a84b2;
  font-size: 13px;
}
.login-btn {
  margin-top: 4px;
}
.bottom-links {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 14px;
}
.bottom-links a {
  color: #722ed1;
  text-decoration: none;
}
.bottom-links a:hover {
  text-decoration: underline;
}
</style>
