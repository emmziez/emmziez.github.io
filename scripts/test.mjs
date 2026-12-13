import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const base = process.env.BASE_URL || 'http://127.0.0.1:4325'
const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.+?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
)
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const failures = []
try {
  const context = await browser.newContext({ reducedMotion: 'reduce', baseURL: base })
  // Test feedback without changing the system clipboard.
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value) => {
          window.copied = value
        },
      },
    })
  })
  const page = await context.newPage()
  page.setDefaultTimeout(5500)
  page.on('pageerror', (e) => failures.push(e.message))
  page.on('response', (res) => {
    if (res.status() >= 400) failures.push(res.url() + ' ' + res.status())
  })
  const mobile = async () => page.setViewportSize({ width: 390, height: 844 })
  const desktop = async () => page.setViewportSize({ width: 1440, height: 900 })
  for (const route of routes) {
    await desktop()
    await page.goto(route)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        Array.from(document.images, async (img) => {
          img.loading = 'eager'
          await img.decode()
        }),
      )
    })
    if (route.includes('/proyectos/')) {
      await page.locator('video').evaluate(async (v) => {
        if (!(v instanceof HTMLVideoElement)) throw Error('Expected video')
        v.muted = true
        await v.play()
        v.pause()
        const track = v.textTracks[0]
        track.mode = 'hidden'
        await new Promise((resolve, reject) => {
          if (track.cues?.length === 5) return resolve()
          const el = v.querySelector('track')
          el.onload = () => (track.cues?.length === 5 ? resolve() : reject(Error('Incomplete captions')))
          el.onerror = () => reject(Error('Track failed'))
          setTimeout(() => reject(Error('Caption timeout')), 3000)
        })
        if (!v.videoWidth || !v.duration) throw Error('Missing video data')
      })
    }
    {
      const r = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'wcag2aaa'])
        .analyze()
      for (const v of r.violations) {
        console.log(
          route,
          v.id,
          v.nodes.length,
          v.nodes.slice(0, 4).map((n) => [n.target, n.failureSummary]),
        )
        failures.push(route + ' ' + v.id)
      }
    }
    for (const [w, h] of [
      [1440, 900],
      [1280, 720],
      [1024, 768],
      [768, 1024],
      [568, 360],
      [390, 844],
      [320, 640],
    ]) {
      await page.setViewportSize({ width: w, height: h })
      const problem = await page.evaluate(() => {
        const rect = (s) => document.querySelector(s)?.getBoundingClientRect()
        if (document.documentElement.scrollWidth > innerWidth + 1) return 'horizontal overflow'
        if (rect('.intro') && rect('.intro').top < rect('.bar').bottom) return 'intro overlaps menu'
        if (rect('.intro') && rect('.intro').bottom > rect('.dock').top) return 'intro overlaps dock'
        if (rect('.headshot')) {
          const titles = Array.from(document.querySelectorAll('main h2'))
          if (titles.length < 9 || new Set(titles.map(t => getComputedStyle(t).fontSize)).size !== 1)
            return 'section heading sizes differ'
          if (titles.some(t => t.scrollWidth > t.clientWidth + 5)) return 'title overflows'
          if (!rect('#corolla') || !rect('#cosmos') || !rect('.hummer')) return 'missing hero artwork'
          const face = rect('.headshot')
          if (face.top < rect('.bar').bottom || face.right > innerWidth || face.left < 0)
            return 'portrait out of bounds'
          if (face.left < rect('#name').right && face.bottom > rect('#name').top) return 'name overlaps portrait'
          if (getComputedStyle(document.documentElement).colorScheme !== 'dark') return 'wrong color scheme'
        }
        if (rect('.signature').right > rect('.settings').left) return 'header overlaps'
      })
      if (problem) failures.push([route, w, problem])
    }
  }
  await mobile()
  await page.goto('/')
  assert.equal(await page.locator('html').getAttribute('data-motion'), 'off')
  await page.click('.motion')
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-motion'), 'on')
  await page.click('.motion')
  await page.click('.menu-toggle')
  assert(
    await page
      .locator('#menu a')
      .first()
      .evaluate((e) => document.activeElement === e),
  )
  await page.keyboard.press('Escape')
  assert(await page.locator('#menu').isHidden())
  await page.click('.menu-toggle')
  await page.keyboard.press('Shift+Tab')
  assert(await page.locator('#emi-open').evaluate(el => document.activeElement === el))
  assert(await page.locator('#menu').isHidden())
  await page.keyboard.press('Shift+Tab')
  assert(await page.locator('.signature').evaluate(el => document.activeElement === el))
  assert(await page.locator('#menu').isHidden())
  await page.click('.kitten')
  assert(await page.locator('.kitten small').textContent())
  const originalColor = await page.locator('#name em').evaluate((el) => getComputedStyle(el).color)
  await page.click('.paintbox button:last-child')
  assert.equal(await page.getAttribute('.paintbox button:last-child', 'aria-pressed'), 'true')
  assert.notEqual(await page.locator('#name em').evaluate((el) => getComputedStyle(el).color), originalColor)
  await page.click('.headshot')
  assert.equal(await page.getAttribute('#enlarged img', 'src'), base + '/art/emelie.webp')
  assert(await page.locator('#viewer .next').isHidden())
  await page.keyboard.press('Escape')
  await page.click('.intro .primary')
  await page.waitForURL('**/#proyectos')
  await page.waitForSelector('[data-section="proyectos"][aria-current]', { state: 'attached' })
  await page.locator('#identidad .brand-study .photo').first().click()
  assert.match(await page.getAttribute('#enlarged img', 'src'), /aset-structure\.webp$/)
  await page.keyboard.press('ArrowRight')
  assert.match(await page.getAttribute('#enlarged img', 'src'), /aset-apparel\.webp$/)
  await page.keyboard.press('Escape')
  const download = page.waitForEvent('download')
  await page.click('.intro [download]')
  assert.equal((await download).suggestedFilename(), 'Emelie-Rowland-ES.pdf')
  // Exercise real clicks without contacting Gmail or creating a draft.
  await context.route('https://mail.google.com/**', route => route.fulfill({ contentType: 'text/html', body: '' }))
  const checkGmail = async (selector) => {
    const [tab] = await Promise.all([page.waitForEvent('popup'), page.click(selector)])
    const url = new URL(tab.url())
    await tab.close()
    assert.equal(url.origin + url.pathname, 'https://mail.google.com/mail/')
    assert.equal(url.searchParams.get('view'), 'cm')
    assert.equal(url.searchParams.get('to'), 'emelie.fve03@gmail.com')
  }
  for (const [path, resize] of [['/', mobile], ['/en/', desktop]]) {
    await resize()
    await page.goto(path)
    await checkGmail('.contact-link')
    await page.click('.availability')
    await page.waitForURL('**/#contacto')
    await checkGmail('#contacto a.primary')
    await checkGmail('footer .foot a:last-child')
    await page.click('[data-copy]')
    assert.equal(await page.evaluate(() => window.copied), await page.textContent('#email'))
  }
  for (const [route, lang] of [
    ['/cv/', 'ES'],
    ['/en/cv/', 'EN'],
  ]) {
    await page.goto(route)
    await checkGmail('.resume address > a')
    const downloadWork = page.waitForEvent('download')
    await page.click('.resume a[download][href*="Portfolio"]')
    assert.equal((await downloadWork).suggestedFilename(), 'Emelie-Rowland-Portfolio-' + lang + '.pdf')
  }
  await page.goto('/archivo/')
  const visible = page.locator('.gallery .bundle:visible')
  assert.equal(await visible.count(), 24)
  assert.equal(await page.locator('[data-filter="ui"]').count(), 0)
  const groups = await visible.evaluateAll(cards => cards.map(card => ({
    client: card.dataset.client,
    paths: Array.from(card.querySelectorAll('a.photo'), a => a.getAttribute('href')),
    galleries: Array.from(card.querySelectorAll('a.photo'), a => a.dataset.group),
  })))
  assert.equal(new Set(groups.map(g => g.client)).size, groups.length)
  const labels = await visible.locator('.photo img').evaluateAll(images => images.map(img => img.alt))
  assert(labels.every(label => label.trim().length > 0))
  assert.equal(new Set(labels).size, 68)
  const graphics = groups.flatMap(g => g.paths)
  assert.equal(graphics.length, 68)
  assert.equal(new Set(graphics).size, graphics.length)
  for (const group of groups) {
    assert(group.paths.length >= 2, group.client + ' needs a series')
    assert(group.galleries.every(id => id === group.client))
  }
  const featured = [
    ['blindside', 'blindside-sale', 2],
    ['wff', 'wff-community', 3],
    ['two-claws', 'two-claws-oct', 3],
    ['panda', 'panda-menu', 3],
  ]
  for (const [id, stem, count] of featured) {
    assert.deepEqual(groups.find(g => g.client === id).paths,
      Array.from({ length: count }, (_, i) => '/work/signal/' + stem + '-' + (i + 1) + '.webp'))
  }
  const october = ['flannel','monthly','halloween'].map(s => '/work/signal/email/' + s + '.webp')
  assert.deepEqual(groups.find(g => g.client === 'triple-b').paths, october)
  await page.click('[data-filter="signal"]')
  assert.equal(await visible.count(), 20)
  assert.equal(await visible.locator('a[href*="aset-"]').count(), 0)
  await page.click('[data-filter="email"]')
  assert.equal(await visible.count(), 1)
  await visible.locator('button').click()
  assert.equal(await page.getAttribute('#enlarged img', 'src'), base + october[0])
  await page.locator('#enlarged img').evaluate(img => img.decode())
  assert(await page.locator('#enlarged').evaluate(e => e.scrollHeight > e.clientHeight))
  await page.locator('#enlarged').evaluate(e => { e.scrollTop = 90 })
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.getAttribute('#enlarged img', 'src'), base + october[1])
  assert.equal(await page.locator('#enlarged').evaluate(e => e.scrollTop), 0)
  await page.keyboard.press('Escape')
  await page.click('[data-filter="branding"]')
  assert.equal(await visible.count(), 2)
  const guide = page.locator('.gallery [data-client="aset"]')
  assert.equal(await guide.locator('.photo').count(), 5)
  await guide.locator('button').click()
  for (let i = 0; i < 6; i++) {
    assert.match(await page.getAttribute('#enlarged img','src'), /signal\/aset-/)
    assert.match(await page.textContent('#caption'), /ASET Partners · /)
    await page.keyboard.press('ArrowRight')
  }
  await page.keyboard.press('Escape')
  await page.click('[data-filter="editorial"]')
  assert.equal(await visible.count(), 1)
  await page.goBack()
  assert.equal(await visible.count(), 2)
  await page.goForward()
  assert.equal(await visible.count(), 1)
  await page.click('a[hreflang="en"]')
  await page.waitForURL('**/en/archivo/?f=editorial')
  const el = visible.locator('.photo').first()
  await el.focus()
  await page.keyboard.press('Enter')
  const viewer = page.locator('#viewer')
  assert(await viewer.isVisible())
  const initial = await page.textContent('#caption')
  await page.keyboard.press('ArrowRight')
  assert.notEqual(await page.textContent('#caption'), initial)
  await page.keyboard.press('Escape')
  assert(await viewer.isHidden())
  assert(await el.evaluate((e) => e === document.activeElement))
  await desktop()
  for (const route of ['/', '/en/']) {
    await page.goto(route)
    assert.equal(await page.locator('#post-list .bundle').count(), 20)
    const links = selector => page.locator(selector + ' .photo').evaluateAll(nodes => nodes.map(a => a.getAttribute('href')))
    for (const [id] of featured) {
      assert.deepEqual(await links('#post-list [data-client="' + id + '"]'), groups.find(g => g.client === id).paths)
    }
    assert.equal(await page.locator('#post-list [data-client="triple-b"]').count(), 0)
    assert.deepEqual(await links('#email-marketing'), october)
  }
  assert.equal(await page.locator('.collage img[src*="/signal/yokai"]').count(), 3)
  assert.equal(await page.locator('#reels [data-client] .related .photo').count(), 5)
  assert.equal(await page.locator('#identidad .brand-study .photo').count(), 5)
  await page.locator('.pager button').last().click()
  await page.waitForFunction(() => document.querySelector('#post-list').scrollLeft > 10)
  await page.locator('.pager button').first().click()
  await page.waitForFunction(() => document.querySelector('#post-list').scrollLeft === 0)
  await page.locator('.pager button').first().click()
  await page.waitForFunction(() => {
    const rail = document.querySelector('#post-list')
    return Math.abs(rail.scrollLeft + rail.clientWidth - rail.scrollWidth) < 2
  })
  await page.locator('.pager button').last().click()
  await page.waitForFunction(() => document.querySelector('#post-list').scrollLeft === 0)
  await page.locator('#post-list .photo').first().click()
  assert.match(await page.getAttribute('#enlarged img', 'src'), /signal\/blindside-sale-1\.webp$/)
  await page.keyboard.press('ArrowRight')
  assert.match(await page.getAttribute('#enlarged img', 'src'), /signal\/blindside-sale-2\.webp$/)
  await page.keyboard.press('ArrowRight')
  assert.match(await page.getAttribute('#enlarged img', 'src'), /signal\/blindside-sale-1\.webp$/)
  await page.keyboard.press('Escape')
  for (const [app, shot] of [['cockpit', 'cockpit-chat'], ['cluster', 'cluster-timeline']]) {
    await page.locator('input[name="' + app + '-view"][value="' + shot + '"]').check()
    const link = page.locator('.suite-stage a[href$="/' + shot + '.webp"]')
    // Wait for the lazy image to acquire dimensions after jumping down the page.
    await link.waitFor({ state: 'visible' })
    await link.locator('img').evaluate(img => img.decode())
    assert(await link.isVisible())
    await link.click()
    assert((await page.getAttribute('#enlarged img', 'src')).endsWith('/' + shot + '.webp'))
    await page.keyboard.press('Escape')
  }
  const reels = page.locator('#reels video')
  assert.equal(await reels.count(), 2)
  for (const video of await reels.all()) {
    await video.evaluate(async v => {
      if (!(v instanceof HTMLVideoElement)) throw Error('Missing reel')
      v.muted = true
      await v.play()
    })
    assert(await video.evaluate(v => v instanceof HTMLVideoElement &&
      v.duration > 10 && v.videoWidth === 720 && v.videoHeight === 1280))
  }
  assert(await reels.first().evaluate(v => v instanceof HTMLVideoElement && v.paused))
  await reels.last().evaluate(v => { if (v instanceof HTMLVideoElement) v.pause() })
  await page.click('.dock [href="#apps"]')
  await page.waitForURL('**/en/#apps')
  await page.waitForSelector('[data-section="proyectos"][aria-current]', { state: 'attached' })
  await page.click('.project-link[href="/en/proyectos/tess/"]')
  await page.waitForURL('**/en/proyectos/tess/')
  await page.click('.outline a:nth-child(2)')
  await page.waitForURL('**/#parte-2')
  await page.locator('.screens .photo').first().click()
  assert(await viewer.isVisible())
  await page.click('.close')
  assert(await viewer.isHidden())
  assert.deepEqual(failures, [])
  console.log(
    'Passed',
    routes.length,
    'pages at seven widths, photo and video decoding, navigation, filters, keyboard, motion, copy and PDF download.',
  )
} finally {
  await browser.close()
}
