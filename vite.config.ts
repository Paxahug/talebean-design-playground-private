import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3180,
    strictPort: true,
    host: '127.0.0.1',
  },
  preview: {
    port: 3180,
    strictPort: true,
    host: '127.0.0.1',
  },
});
