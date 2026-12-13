import { readFile } from 'node:fs/promises'
import { imageMetadata } from 'astro/assets/utils'
import { groups } from './archive'

// Only prepare derivatives of the public portrait and the selected archive pieces.
const assets = ['/art/emelie.webp', ...groups.flatMap(group => group.items.map(item => '/work/' + item.path))]
export const previews = await Promise.all(assets.map(async src => {
  const { width, height, format } = await imageMetadata(await readFile('public' + src), src)
  const sizes = src.startsWith('/art/') ? [420, 672, 960] : [240, 480]
  const variants = format === 'svg' ? [] : sizes.filter(w => w < width).map(w => ({
    width: w, asset: w + src.replace(/\.[^.]+$/, ''),
  }))
  return { src, width, height, variants }
}))

export function responsive(src: string, sizes: string) {
  const image = previews.find(item => item.src === src)
  if (!image) throw new Error('Unknown public image ' + src)
  const { width, height, variants } = image
  if (!variants.length) return { width, height }
  // Astro dev matches the dynamic route with a slash. Pages serves the static file.
  const suffix = import.meta.env.DEV ? '.webp/' : '.webp'
  const sources = variants.map(v => '/previews/' + v.asset + suffix + ' ' + v.width + 'w')
  return { width, height, sizes, srcset: [...sources, src + ' ' + width + 'w'].join(', ') }
}
