import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // 모든 네트워크 인터페이스에서 접속 허용 (모바일 접속용)
    port: 5173,
    strictPort: false, // 5173이 사용 중이면 자동으로 5174 등 다음 포트 사용
    hmr: {
      overlay: true,
    }
  },
});