import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { seoPlugin } from './scripts/seo-plugin.ts';

export default defineConfig(({ mode }) => {
  // SITE_URL (no VITE_ prefix: build-time only, never shipped to the browser).
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') };
  return {
    plugins: [react(), tailwindcss(), seoPlugin(env)],
    server: { port: 5173, strictPort: true },
  };
});
