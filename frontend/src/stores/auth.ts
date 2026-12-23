// ============ 登录态 Store ============
// 全局共享"当前登录用户"。任何页面 useAuthStore() 都能拿到。
//
// 关键点：你的后端登录接口返回的是 User 对象，没有 token。
// 所以登录态 = 把这个 User 存起来：
//   - 内存里 user 变量（页面切换不丢）
//   - localStorage 里也存一份（刷新浏览器不丢）

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi } from '@/api/auth'
import type { User } from '@/types'

export const useAuthStore = defineStore('auth', () => {
  // 初始化时从 localStorage 恢复，刷新页面还能保持登录
  const user = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'))

  // 登录成功后调用：写入内存 + 写入 localStorage
  function setUser(u: User) {
    user.value = u
    localStorage.setItem('user', JSON.stringify(u))
  }

  // 退出登录：两处都清掉
  function clearUser() {
    user.value = null
    localStorage.removeItem('user')
  }

  // 调用后端登录接口，成功后保存用户并返回
  async function login(username: string, password: string) {
    const u = await loginApi({ username, password })
    setUser(u)
    return u
  }

  return { user, setUser, clearUser, login }
})
