import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: true,
    port: 5175,
    proxy: {
      '/api': {
        target: 'http://192.168.77.228',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/bpmplus/api/v1'),
      },
    },
  },
  plugins: [react(), tailwindcss()],
  build: {
    // The backend serves the UI from here (ServeStaticModule in backend/src/app.module.ts).
    outDir: '../backend/frontend/dist',
    // Outside the project root, so Vite does not clear the old build unless told to.
    emptyOutDir: true,
  },
});
