import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import { resolveSiteName, sitePlugin } from './build/site-plugin';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ mode }) => {
  const site = resolveSiteName(mode);
  return {
    plugins: [react(), imagetools(), sitePlugin(site, root)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@site': fileURLToPath(new URL(`./sites/${site}`, import.meta.url)),
      },
    },
    css: {
      modules: {
        // Class names stay kebab-case in CSS (as in the Vue version) and read as camelCase in TSX.
        localsConvention: 'camelCaseOnly',
      },
    },
    build: {
      outDir: `dist/${site}`,
      emptyOutDir: true,
    },
  };
});
