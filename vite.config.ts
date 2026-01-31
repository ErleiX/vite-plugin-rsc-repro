import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import rsc from '@vitejs/plugin-rsc'
import fs from 'node:fs'

function dumpTransformedCode(): Plugin {
  return {
    name: 'dump-transformed-code',
    apply: 'serve',
    enforce: 'post', // Run after other plugins (including RSC)
    applyToEnvironment: (env) => env.name === 'rsc' || env.name === 'ssr',
    transform(code, id) {
      if (id.includes('@repo') && id.includes('custom-event')) {
        console.log('\n========== TRANSFORMED CODE ==========')
        console.log(`Environment: ${this.environment?.name}`)
        console.log(`File: ${id}`)
        console.log('---------------------------------------')
        console.log(code)
        console.log('=======================================\n')
        
        // Also write to a file for easier inspection
        fs.writeFileSync('transformed-custom-event.js', code)
      }
      return null // Don't modify, just log
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [dumpTransformedCode(), react(), rsc()],
  environments: {
      rsc: {
        resolve: {
          noExternal: ['@repo/custom-event']
        }
      },
      ssr: {
        resolve: {
          noExternal: ['@repo/custom-event']
        }
      }
    },
  build: {
    rollupOptions: {
      input: {
        index: './index.html',
      },
    },
  },
})
