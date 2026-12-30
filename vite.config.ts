import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import { defineConfig } from 'vitest/config';

import { articles } from './vite/articles.ts';

export default defineConfig({
    plugins: [react(), tailwindcss(), imagetools(), articles()],
    // Images are loaded lazily, inlining them would only bloat the script
    build: { outDir: 'build', assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
    server: { port: 3000 },
    test: {
        environment: 'jsdom',
        include: ['{src,vite}/**/*.test.{ts,tsx}'],
        setupFiles: './src/test/setup.ts',
    },
});
