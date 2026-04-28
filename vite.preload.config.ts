import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, './src/shared'),
      '@': path.resolve(__dirname, './src'),
    },
    // 确保可以正确解析 .ts 文件
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
  },
  build: {
    outDir: '.vite/build',
    sourcemap: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/main/preload.ts'),
      output: {
        entryFileNames: 'preload.js',
        format: 'cjs',
      },
    },
  },
});
