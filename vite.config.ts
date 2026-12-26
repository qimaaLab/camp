import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Two separate pages: the public site, and the staff panel at /admin/. Neither loads the other's code.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild ? {} : { rollupOptions: { input: ['index.html', 'admin/index.html'] } },
}))
