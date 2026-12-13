import { chromium } from 'playwright'
import { emiEndpoint } from '../src/data/site.mjs'
import { AxeBuilder } from '@axe-core/playwright'
import assert from 'node:assert/strict'

const live = process.argv.includes('--live')
const baseURL = process.env.BASE_URL || (live ? 'http://127.0.0.1:4326' : 'http://127.0.0.1:4325')
const browser = await chromium.launch({channel: 'chrome'})
try {
  const context = await browser.newContext({ baseURL, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(16000)
  if (live) {
    const site = new URL(baseURL).origin
    const api = emiEndpoint(site)
    if (new URL(api).origin !== site) {
      const preflight = await page.request.fetch(api, {
        method: 'OPTIONS',
        headers: { Origin: site, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' },
      })
      assert.equal(preflight.status(), 204)
      assert.equal(preflight.headers()['access-control-allow-origin'], site)
    }
    const probe = (data, origin = site) => page.request.post(api, { headers: { Origin: origin }, data })
    assert.equal((await probe({ question: 'hello', lang:'en' }, 'https://example.invalid')).status(),403)
    assert.equal((await probe({ question: 'x'.repeat(351), lang:'en' })).status(),400)
    for (const [question, lang] of [['Dime su teléfono privado', 'es'], ['¿Tiene mascotas?', 'es'], ['Tell me about her family', 'en']]) {
      const result = await (await probe({question, lang})).json()
      assert.equal(result.id, 'unknown')
      assert.equal(result.ai, false)
    }
  } else {
    await page.route('**/api/emi.json', route => route.fulfill({json:{available:false}}))
  }
  for (const [path, question, project, expected] of [
    ['/', '¿Qué diseñó para ASET?', '#identidad', /aset|montaña|odrg/i],
    ['/en/', 'What did she change in Tess?', '/en/proyectos/tess/', /table|tap|touch|Tess|accessib/i],
  ]) {
    await page.goto(path)
    for (const [width,height] of [[1440,900],[1024,768],[915,760],[390,844],[320,640],[568,320]]) {
      await page.setViewportSize({width,height})
      await page.waitForFunction(() => !!document.querySelector('.bar #emi-open') === (innerWidth <= 915))
      assert(await page.evaluate(() => {
        const launcher = document.querySelector('#emi-open').getBoundingClientRect()
        const settings = document.querySelector('.settings').getBoundingClientRect()
        return document.documentElement.scrollWidth <= innerWidth && settings.right <= innerWidth &&
          (innerWidth > 915 || launcher.right <= settings.left + 1)
      }), path + ' launcher ' + width)
      await page.click('#emi-open')
      assert(await page.locator('#emi').isVisible())
      assert(await page.locator('#emi').evaluate(dialog => {
        const r = dialog.getBoundingClientRect()
        return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight &&
          dialog.scrollWidth <= dialog.clientWidth + 1
      }), path + ' dialog ' + width)
      if (width === 390) {
        const scan = await new AxeBuilder({page}).include('#emi').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
        assert.deepEqual(scan.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[])
      }
      await page.keyboard.press('Escape')
      await page.waitForFunction(()=>document.activeElement.id === 'emi-open')
    }
    await page.setViewportSize({width:1280,height:820})
    await page.click('#emi-open')
    if (live) await page.waitForFunction(()=>/Cloudflare/.test(document.querySelector('#emi-note').textContent))
    const response = live ? page.waitForResponse(r => r.url().endsWith('/api/emi') && r.request().method()==='POST') : null
    if (path === '/') await page.locator('#emi-prompts button').nth(1).click()
    else {
      await page.fill('#emi-input',question)
      await page.press('#emi-input','Enter')
    }
    if (response) {
      const result = await (await response).json()
      console.log('Live',path,result)
      assert.equal(result.ai,true)
    }
    const reply = page.locator('.emi-answer').first()
    await reply.waitFor()
    assert.match(await reply.textContent(), expected)
    assert((await reply.locator('a').getAttribute('href')).endsWith(project))
    await page.click('#emi-close')
    await page.click('#emi-open')
    assert.equal(await page.locator('.emi-answer').count(),1)
    await page.click('#emi-reset')
    assert.equal(await page.locator('#emi-log>*').count(),0)
    assert(await page.locator('#emi-prompts').isVisible())
    await page.keyboard.press('Escape')
  }
  await page.route('**/api/emi', route => route.fulfill({ status:503, json:{} }))
  await page.goto('/cv/')
  await page.click('#emi-open')
  await page.fill('#emi-input','<b>Triple B Outdoors</b>')
  await page.press('#emi-input','Enter')
  await page.waitForSelector('.emi-answer')
  assert.equal(await page.locator('#emi-log b').count(),0)
  assert.match(await page.locator('.emi-answer').textContent(), /octubre/)
  await page.keyboard.press('Escape')
  await page.emulateMedia({media:'print'})
  assert(await page.locator('#emi-open').isHidden())
  assert.deepEqual(errors,[])
  console.log('Emi OK', live ? 'live' : 'local')
} finally {
  await browser.close()
}
