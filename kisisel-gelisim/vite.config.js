import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        target: 'es2022',
        modulePreload: { polyfill: false },
        rollupOptions: {
            input: { index: 'index.html', kvkk: 'kvkk.html' },
        },
    },
    preview: { allowedHosts: true },
});
