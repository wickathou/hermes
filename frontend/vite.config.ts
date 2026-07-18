import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            'stores': path.resolve(__dirname, './src/stores'),
            'pages': path.resolve(__dirname, './src/pages'),
            'components': path.resolve(__dirname, './src/components'),
            'services': path.resolve(__dirname, './src/services'),
            'hooks': path.resolve(__dirname, './src/hooks'),
            'hocs': path.resolve(__dirname, './src/hocs'),
            'types': path.resolve(__dirname, './src/types'),
            'lib': path.resolve(__dirname, './src/lib'),
        },
    },
    server: {
        port: 5173,
        proxy: {
            '/api': {
                target: 'http://localhost:8000',
                changeOrigin: true,
            },
        },
    },
})