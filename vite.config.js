import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite dev server + bundler with the React plugin (JSX + Fast Refresh).
// Same tooling as the donor project.
export default defineConfig({
  plugins: [react()],
})
