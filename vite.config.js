import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import fs from 'fs';

export default defineConfig({
    server: {
        https: {
            key: fs.readFileSync('/Users/phutv/.config/valet/Certificates/ci.test.key'),
            cert: fs.readFileSync('/Users/phutv/.config/valet/Certificates/ci.test.crt'),
        },
        host: 'ci.test',
        port: 5174,
    },
    plugins: [
        laravel({
            input: 'resources/js/app.tsx',
            refresh: true,
        }),
        react(),
    ],
});
