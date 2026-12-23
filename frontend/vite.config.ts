import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    // 配置 @ 路径别名：代码里写 @/xxx 就等价于 src/xxx
    // 注意：之前没配这个，所以所有 import ... from '@/xxx' 全部报"找不到模块"
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173, // 前端开发服务器端口
    proxy: {
      // 所有以 /api 开头的请求，转发到后端 8080
      // 例如前端请求 /api/user/login → 后端收到 /user/login
      // 好处：前后端同源，绕开 CORS 跨域问题，后端一行不用改
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true, // 修改请求头 Host 为目标地址，避免后端校验来源
        rewrite: (path) => path.replace(/^\/api/, ''), // 去掉 /api 前缀
      },
    },
  },
})
