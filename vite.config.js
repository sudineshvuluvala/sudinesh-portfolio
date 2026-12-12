import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: process.env.FIGMA
      ? process.env.FIGMA_DEV_SERVER_HOST || '0.0.0.0'
      : 'localhost',
    port: process.env.FIGMA ? Number(process.env.PORT) : 5173,
    strictPort: Boolean(process.env.FIGMA),
  },
});
