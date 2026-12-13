import { readFile } from 'node:fs/promises'
import type { APIRoute } from 'astro'
import { imageConfig } from 'astro:assets'
import sharp from 'astro/assets/services/sharp'
import { previews } from '../../data/previews'

export const getStaticPaths = () => previews.flatMap(({ src, variants }) =>
  variants.map(({ width, asset }) => ({ params: { asset }, props: { src, width } })),
)

export const GET: APIRoute = async ({ props }) => {
  const { src, width } = props
  const input = await readFile('public' + src)
  const { data } = await sharp.transform(input, { src, width, format: 'webp', quality: 84 }, imageConfig)
  return new Response(new Uint8Array(data), { headers: { 'Content-Type': 'image/webp' } })
}
