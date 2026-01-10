import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
  host: '0.0.0.0', // 允许局域网访问
  port: 3000, // 可自定义端口
  cors: true, // 开启跨域
  open: true // 启动时自动打开浏览器
  }
})
