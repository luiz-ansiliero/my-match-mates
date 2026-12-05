import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(import.meta.dirname, 'app'),
  publicDir: resolve(import.meta.dirname, 'assets'),
  build: {
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'app/index.html'),
        login: resolve(import.meta.dirname, 'app/pages/login/index.html'),
        cadastro: resolve(import.meta.dirname, 'app/pages/cadastro/index.html'),
        perfil: resolve(import.meta.dirname, 'app/pages/perfil/index.html'),
      },
    },
  },
});
