import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests', workers: 1,
  webServer: { command: 'npm run build && npx vite preview --port 4173 --strictPort', port: 4173, reuseExistingServer: true, timeout: 120000 },
  use: { baseURL: 'http://localhost:4173' },
})
