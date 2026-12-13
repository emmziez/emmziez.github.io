import { sitemap } from '../data/routes'
import type { APIRoute } from 'astro'
export const GET: APIRoute = ({ site }) => {
  const location = (path: string) => new URL(path, site).href.replaceAll('&', '&amp;')
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
      sitemap.map(({ path, images }) =>
        '<url><loc>' + location(path) + '</loc>' +
        images.map(src => '<image:image><image:loc>' + location(src) + '</image:loc></image:image>').join('') +
        '</url>'
      ).join('\n') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
