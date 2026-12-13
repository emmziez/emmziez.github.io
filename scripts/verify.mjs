import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { parse } from 'parse5'
import config from '../astro.config.mjs'

// Compare exact paths, including case, even when developing on macOS.
const origin = new URL(config.site).origin
const files = new Set(
  readdirSync('dist', { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => '/' + relative('dist', join(entry.parentPath, entry.name)).split(sep).join('/')),
)
const pages = new Map()
const errors = new Set()
const pdfs = new Set()
const fail = (from, message) => errors.add(from + ' → ' + message)
const read = (path) => readFileSync('dist' + path, 'utf8')

function* elements(node) {
  if (node.tagName) yield node
  for (const child of node.childNodes ?? []) yield* elements(child)
}

const googleVerification = '/googlefe2005926eee2c9e.html'
if (!files.has(googleVerification) || read(googleVerification) !== 'google-site-verification: ' + googleVerification.slice(1))
  fail(googleVerification, 'missing or modified Search Console verification file')

for (const file of files) {
  if (file !== '/.nojekyll' && statSync('dist' + file).size === 0) fail(file, 'empty file')
  if (/^\/(?:work\/drawings\/|art\/profile\.jpg$)|\.(?:dng|heic)$/i.test(file)) fail(file, 'private reference asset')
  if (/\.(?:js|html|json|xml|txt|vtt)$/.test(file)) {
    const content = read(file)
    const personal = /\b(?:mi|mis|my)\s+(?:pareja|espos[oa]|mamá|papás?|padres|familia|jef[ea]|mascotas?|husband|wife|partner|parents|family|boss|pets?)\b/i
    const privateReference = /(?:canva\.com\/design|\/Users\/|compaction-snapshots)/i
    const relocation = /\b(?:me (?:voy|vaya) a|move to) [A-Z][a-z]+/
    if (personal.test(content) || privateReference.test(content) || relocation.test(content))
      fail(file, 'private material in the public build')
  }
  if (!file.endsWith('.html') || file === googleVerification) continue
  if (/\/work\/drawings\/|\/art\/profile\.jpg/.test(read(file))) fail(file, 'reference asset in template')
  const path = file.replace(/\/index\.html$/, '/')
  const nodes = Array.from(elements(parse(read(file))), (node) => ({
    tag: node.tagName,
    attrs: Object.fromEntries(node.attrs.map((a) => [a.name, a.value])),
    content: ['title', 'script', 'style'].includes(node.tagName) ? node.childNodes[0]?.value : undefined,
  }))
  const ids = new Set(nodes.map((n) => n.attrs.id).filter(Boolean))
  const lang = nodes.find((n) => n.tag === 'html').attrs.lang?.split('-')[0]
  pages.set(path, { nodes, ids, lang })
}

function check(from, value) {
  if (!value?.trim() || !URL.canParse(value, origin + from)) return fail(from, 'invalid URL ' + value)
  const url = new URL(value, origin + from)
  if (url.origin !== origin) return
  let path, hash
  try {
    path = decodeURIComponent(url.pathname).replace(/\/index\.html$/, '/')
    hash = decodeURIComponent(url.hash.slice(1))
  } catch {
    return fail(from, 'invalid encoding ' + value)
  }
  const page = pages.get(path)
  if (!page && !files.has(path)) return fail(from, 'missing ' + value)
  if (page && hash && !page.ids.has(hash)) fail(from, 'missing fragment ' + value)
  if (/\.pdf$/i.test(path)) pdfs.add(path)
  return page
}

function checkCSS(path, css = '') {
  for (const [, ref] of css.matchAll(/url\(\s*['"]?([^'")]+?)['"]?\s*\)/gi)) {
    if (!ref.startsWith('#')) check(path, ref)
  }
}

const sitemap = files.has('/sitemap.xml') ? read('/sitemap.xml') : ''
const locations = Array.from(sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g), (m) => m[1])
if (!read('/robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml')) fail('/robots.txt', 'incorrect site')
if (!pages.size || !locations.length) fail('/sitemap.xml', 'missing pages or sitemap')
for (const url of locations) {
  if (!url.startsWith(origin + '/') || !check('/sitemap.xml', url))
    fail('/sitemap.xml', 'invalid page ' + url)
}
if (locations.length !== new Set(locations).size) fail('/sitemap.xml', 'duplicate page URL')
const images = new Set()
for (const [, url, block] of sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)) {
  if (!url.startsWith(origin + '/')) continue
  const page = pages.get(new URL(url).pathname)
  const sources = new Set(page?.nodes.filter(n => n.tag === 'img' && n.attrs.src)
    .map(n => new URL(n.attrs.src, url).href))
  for (const [, src] of block.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
    if (!sources.has(src)) fail(url, 'sitemap image absent from page ' + src)
    images.add(src)
  }
}
if (!images.size) fail('/sitemap.xml', 'no images')
for (const image of images) {
  if (!image.startsWith(origin + '/') || !/\.(webp|png|svg|jpe?g)$/i.test(image))
    fail('/sitemap.xml', 'invalid image ' + image)
  else check('/sitemap.xml', image)
}
for (const file of files) if (file.endsWith('.css')) checkCSS(file, read(file))

const titles = new Set()
const descriptions = new Set()

for (const [path, page] of pages) {
  const canonical = []
  const alternate = new Map()
  for (const { tag, attrs: a, content } of page.nodes) {
    for (const key of ['href', 'src', 'poster', 'action']) if (key in a) check(path, a[key])
    if (tag === 'img' && !a.src && !a.srcset) fail(path, 'image without source')
    if (a.srcset && !a.srcset.includes('data:')) {
      for (const part of a.srcset.split(',')) check(path, part.trim().split(/\s+/)[0])
    }
    if (tag === 'meta' && ['og:image', 'twitter:image'].includes(a.property ?? a.name)) check(path, a.content)
    if (tag === 'link' && a.rel === 'canonical') canonical.push(a.href)
    if (tag === 'link' && a.rel === 'alternate') alternate.set(a.hreflang, a.href)
    checkCSS(path, a.style)
    if (tag === 'style') checkCSS(path, content)
  }
  if (path === '/404.html') continue
  const expected = new URL(path, origin).href
  const title = page.nodes.filter(n => n.tag === 'title')
  const description = page.nodes.filter(n => n.tag === 'meta' && n.attrs.name === 'description')
  const name = title[0]?.content?.trim()
  const summary = description[0]?.attrs.content?.trim()
  if (title.length !== 1 || !name || titles.has(name)) fail(path, 'missing or duplicate title')
  if (description.length !== 1 || !summary || descriptions.has(summary)) fail(path, 'missing or duplicate description')
  titles.add(name)
  descriptions.add(summary)
  const schema = page.nodes.find(n => n.attrs.type === 'application/ld+json')
  const entry = JSON.parse(schema?.content ?? '{}')['@graph']?.find(item => item['@id'] === expected + '#page')
  if (entry?.url !== expected || entry.inLanguage !== page.lang || entry.name !== name || entry.description !== summary)
    fail(path, 'structured data does not match the page')
  if (alternate.get('x-default') !== alternate.get('es')) fail(path, 'invalid x-default')
  if (!locations.includes(expected)) fail(path, 'missing in sitemap')
  if (canonical.length !== 1 || canonical[0] !== expected) fail(path, 'expected canonical ' + expected)
  for (const lang of ['es', 'en']) {
    const href = alternate.get(lang)
    const target = href?.startsWith(origin + '/') && check(path, href)
    const localizedPath = (lang === 'en' ? '/en' : '') + path.replace(/^\/en\//, '/')
    if (target?.lang !== lang || href !== origin + localizedPath)
      fail(path, 'invalid hreflang ' + lang)
  }
}

if (pdfs.size < 4) fail('CV', 'expected both resume formats in Spanish and English')
for (const path of pdfs) {
  const pdf = readFileSync('dist' + path, 'latin1')
  const expectedPages = path.includes('Portfolio-') ? 2 : 1
  if (pdf.match(/\/Type\s*\/Page\b/g)?.length !== expectedPages) fail(path, 'unexpected page count')
  if (!pdf.startsWith('%PDF-') || !pdf.trimEnd().endsWith('%%EOF')) fail(path, 'invalid PDF')
}
if (errors.size) {
  console.error([...errors].join('\n'))
  process.exitCode = 1
} else {
  console.log('Verified %d pages, %d files and %d linked PDFs.', pages.size, files.size, pdfs.size)
}
