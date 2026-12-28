import { createReadStream, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const site = join(import.meta.dirname, '..')

// GitHub Pages serves the repository's top folder, so the finished site is written there.
// The photos already live there in img/: the build leaves them alone, and `npm run dev` reads them from there.
const publishToTopFolder = (): Plugin => ({
  name: 'publish-to-top-folder',
  buildStart() {
    if (!this.meta.watchMode) rmSync(join(site, 'assets'), { recursive: true, force: true })
  },
  configureServer(server) {
    server.middlewares.use('/img', (req, res, next) => {
      const file = join(site, 'img', (req.url ?? '').split('?')[0])
      if (existsSync(file)) createReadStream(file).pipe(res)
      else next()
    })
  },
})

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [react(), publishToTopFolder()],
  // Older phones and the browser inside WeChat don't know newer CSS such as light-dark().
  css: { transformer: 'lightningcss' },
  build: {
    outDir: site,
    emptyOutDir: false,
    target: ['chrome87', 'safari14'],
    cssTarget: ['chrome87', 'safari14'],
  },
})
