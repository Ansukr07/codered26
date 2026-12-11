import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { createRound2Handler } from './api/round2.js'
import { queueDb } from './server/round2-store.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { CODERED_MONGODB_URI } = loadEnv(mode, process.cwd(), 'CODERED_')
  const handler = createRound2Handler(() => queueDb(CODERED_MONGODB_URI), { secure: false })
  function mount(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] !== '/api/round2') return next()
      void handler(req, res)
    })
  }
  return { plugins: [react(), { name: 'round2-api', configureServer: mount, configurePreviewServer: mount }] }
})
