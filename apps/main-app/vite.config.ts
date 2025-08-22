import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': '/src',
      'shared': '/path/to/shared', // Adjust the path as necessary
    },
  },
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
  },
});