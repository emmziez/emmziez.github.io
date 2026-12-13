import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const base = process.env.BASE_URL || 'http://127.0.0.1:4321'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const files = new Map()
  const page = await browser.newPage()
  await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' })
  for (const [lang, path] of [
    ['ES', '/cv/'],
    ['EN', '/en/cv/'],
  ]) {
    const url = new URL(path, base).href
    const response = await page.goto(url)
    if (
      !response?.ok() ||
      !(await page.locator('html[lang="' + lang.toLowerCase() + '"] #cv-name').count())
    ) {
      throw new Error('Could not load the CV at ' + url)
    }
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    const pdf = await page.pdf({
      format: 'A4',
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    })
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0
    if (pages !== 1) throw new Error(url + ' produced ' + pages + ' pages, expected one A4 page')
    files.set('public/cv/Emelie-Rowland-' + lang + '.pdf', pdf)
    await page.evaluate(async () => {
      const template = document.querySelector('#print-work')
      template.replaceWith(template.content.cloneNode(true))
      // Embed print-size JPEGs so the PDF renderer doesn't expand every WebP into a lossless bitmap.
      for (const image of document.querySelectorAll('.folio-page figure img')) {
        await image.decode()
        if (!image.naturalWidth) throw new Error('Missing work sample')
        const canvas = document.createElement('canvas')
        canvas.width = Math.min(image.naturalWidth, image.closest('.hero-pair') ? 995 : 570)
        canvas.height = Math.round((canvas.width * image.naturalHeight) / image.naturalWidth)
        const context = canvas.getContext('2d')
        context.fillStyle = '#ffffff'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.imageSmoothingQuality = 'high'
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        image.src = canvas.toDataURL('image/jpeg', 0.94)
        await image.decode()
      }
      await document.fonts.ready
    })
    const dossier = await page.pdf({
      format: 'A4',
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    })
    const total = dossier.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0
    if (total !== 3) throw new Error(url + ' produced ' + total + ' pages, expected three for portfolio')
    files.set('public/cv/Emelie-Rowland-Portfolio-' + lang + '.pdf', dossier)
  }
  await mkdir('public/cv', { recursive: true })
  for (const [filename, bytes] of files) {
    await writeFile(filename, bytes)
    console.log(filename)
  }
} finally {
  await browser.close()
}
