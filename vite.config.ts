import { defineConfig } from 'vite';
// Relative base so the build can be hosted from any folder (GitHub Pages, itch.io, a CDN...).
export default defineConfig({
  base: './',
  build: { target: 'es2020', chunkSizeWarningLimit: 900 },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
} as any);
