import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: {
    jsxFactory: 'createVNode',
    jsxFragment: 'Fragment', // 如果用不到 fragment 可忽略
  },
});