import { defineConfig } from 'astro/config'
import { portfolioOrigin } from './src/data/site.mjs'
export default defineConfig({
  site: portfolioOrigin,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { concurrency: 1 },
})
