// ============ 请求封装 ============
// 所有接口请求都走这里。做三件统一的事：
//  1. baseURL 统一为 /api（vite 代理会把 /api 转发到后端 8080）
//  2. 响应里 code!==1 时，自动弹错误提示，调用方不用每个接口都写 try/catch 提示
//  3. 成功后，直接把后端 Result 里的 data 拿给调用方（省得每处都写 .data）

import axios from 'axios'
import { message } from 'ant-design-vue' // Ant Design Vue 的 message 轻提示
import type { ApiResult } from '@/types'

// 创建 axios 实例，所有请求的公共配置
const request = axios.create({
  baseURL: '/api', // 走 vite 代理 → http://localhost:8080
  timeout: 10000, // 超过 10 秒视为超时
})

// ---- 请求拦截器：每次"发出请求前"执行 ----
request.interceptors.request.use(
  (config) => {
    // 以后要带 token 之类的，就在这里统一加
    return config
  },
  (error) => Promise.reject(error)
)

// ---- 响应拦截器：每次"收到响应后"执行 ----
request.interceptors.response.use(
  (response) => {
    // 后端所有接口都返回 { code, message, data } 结构
    const res = response.data as ApiResult

    // code = 1 表示成功
    if (res.code === 1) {
      // 只把真正的数据 data 返回给调用方
      // as any：因为 axios 类型规定拦截器要返回 AxiosResponse，但我们返回的是数据本身
      return res.data as any
    }

    // code = 0 表示失败：统一弹错误提示，并中断请求链（调用方会收到 reject）
    message.error(res.message || '请求失败')
    return Promise.reject(new Error(res.message || '请求失败'))
  },
  (error) => {
    // HTTP 层面的错误：网络断开、404、500、代理没启动等
    const msg = error.response?.data?.message || error.message || '网络错误'
    message.error(msg)
    return Promise.reject(error)
  }
)

export default request
