/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getUrl } from './src/utils/getUrl';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: getUrl('/'),
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['dev-dist/**', 'src/main.tsx'],
      thresholds: {
        'src/screens/layout/': {
          statements: 100,
          branches: 100,
          functions: 100,
          lines: 100,
        },
      },
    },
  },
});
