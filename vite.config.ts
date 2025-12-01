
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Chỉ định nghĩa API_KEY để tránh lỗi vòng lặp hoặc lộ thông tin khác
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || '')
  },
  publicDir: 'public',
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});