import { fileURLToPath, URL } from 'node:url'
import { compile } from '@riotjs/compiler'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Thin Vite plugin that compiles Riot.js v10 `.riot` single-file components
 * with `@riotjs/compiler` before downstream transforms.
 */
function riotPlugin(): Plugin {
  return {
    name: 'vite-plugin-riot',
    enforce: 'pre',
    transform(code, id) {
      const cleanId = id.split('?')[0]
      if (!cleanId.endsWith('.riot')) {
        return null
      }

      const compiled = compile(code, { file: cleanId })
      return {
        code: compiled.code,
        map: compiled.map,
      }
    },
  }
}

function parsePort(rawPort: string | undefined): number {
  const parsed = Number(rawPort)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 5000
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const port = parsePort(process.env.PORT ?? env.PORT)

  return {
    plugins: [riotPlugin(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: true,
      port,
    },
    preview: {
      host: true,
      port,
    },
  }
})
