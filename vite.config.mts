import { fileURLToPath } from 'node:url'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { config } from 'dotenv'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

config({ path: ['.env.local', '.env'] })

export default defineConfig({
  server: { port: 3000 },
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  plugins: [tanstackStart(), nitro(), react()],
})
