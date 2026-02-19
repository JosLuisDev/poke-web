import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],
    resolve: {
        // Prefer .tsx/.ts over .js/.jsx so new TS files shadow legacy CRA .js files
        // during the incremental migration (old files are preserved but not loaded)
        extensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
    },
})
