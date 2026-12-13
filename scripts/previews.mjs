import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const base = process.env.BASE_URL || 'http://127.0.0.1:4325'
const browser = await chromium.launch({ channel: 'chrome', headless: true })

try {
  const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } })
  const response = await page.goto(base)
  if (!response?.ok()) throw Error('Homepage unavailable')
  await page.evaluate(async () => {
    await document.fonts.ready
    await document.querySelector('.headshot img').decode()
  })
  await page.screenshot({ path: 'design/desktop.png' })

  // Export the same two vector layers used by the site, with the portrait slot empty.
  const [night, flowers, cat] = await page.evaluate(() =>
    ['.night', '.flowers', '.kitten svg'].map(selector => document.querySelector(selector).innerHTML),
  )
  const dust = await readFile('public/art/stardust.svg', 'utf8')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1520" height="970" viewBox="0 0 1520 970" fill="none">
  <title>Emelie Rowland · Jardín nocturno</title>
  <defs>
    <radialGradient id="halo" cx=".74" cy=".47" r=".5">
      <stop stop-color="#392555"/><stop offset="1" stop-color="#100e1c"/>
    </radialGradient>
  </defs>
  <rect width="1520" height="970" fill="url(#halo)"/>
  <g id="estrellas">${dust.slice(dust.indexOf('>')+1, dust.lastIndexOf('</svg>'))}</g>
  <g id="jardin" transform="translate(674 112) scale(1.08)">
    <g id="cielo">${night}</g>
    <g id="retrato"/>
    <g id="flores">${flowers}</g>
    <g id="gato" transform="translate(100.8 423.5) scale(.7975) rotate(-7 79 66.5)">${cat}</g>
  </g>
</svg>\n`
  if (/<image|data:image|<script/i.test(svg)) throw Error('Unexpected raster or script in vector export')
  await writeFile('design/jardin-nocturno.svg', svg.replaceAll(' href="#', ' xlink:href="#'))

  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('#inicio').screenshot({ path: 'design/mobile.png' })
  await page.setViewportSize({ width: 1200, height: 630 })
  const shareStyle = `
    .bar,.workbench,.actions,.social,.tagline,#emi-open {display:none}
    .studio {padding:0; height:630px;}
    .composition {padding:0}
    .garden {width:104%;margin:0}
    #name {font-size:102px}
    .specialty {font-size:25px}
  `
  for (const [route, file] of [['/', 'share.jpg'], ['/en/', 'share-en.jpg']]) {
    await page.goto(new URL(route, base).href)
    await page.addStyleTag({ content: shareStyle })
    await page.evaluate(async () => {
      await document.fonts.ready
      await document.querySelector('.headshot img').decode()
    })
    await page.screenshot({ path: 'public/art/' + file, quality: 94 })
  }
} finally {
  await browser.close()
}
