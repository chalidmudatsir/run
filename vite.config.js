import { defineConfig } from 'vite';

// base relatif: hasil build jalan di GitHub Pages (/nama-repo/) maupun Cloudflare Pages (/).
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('rapier3d')) return 'rapier';
          if (id.includes('node_modules/three')) return 'three';
        },
      },
    },
  },
});
