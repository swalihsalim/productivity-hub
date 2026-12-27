import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const requiredSettings = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_PUBLISHABLE_KEY']

export default defineConfig(({ command, mode }) => {
  // Without these the site would build but show a blank page, so stop with a clear message
  const settings = loadEnv(mode, import.meta.dirname)
  const missing = requiredSettings.filter((name) => !settings[name])
  if (command === 'build' && missing.length > 0) {
    throw new Error(`Missing settings: ${missing.join(', ')}. See .env.example.`)
  }

  return {
    plugins: [react(), tailwindcss()],
    build: {
      rolldownOptions: {
        output: {
          // Libraries rarely change, so in their own files browsers can keep them between updates
          codeSplitting: {
            groups: [
              { name: 'supabase', test: /node_modules[\\/]@supabase/ },
              { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
            ],
          },
        },
      },
    },
  }
})
