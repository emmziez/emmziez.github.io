import { defineConfig } from 'astro/config'
export default defineConfig({
  site: 'https://emelie-portfolio.emelie-fve03.workers.dev',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { concurrency: 1 },
})
