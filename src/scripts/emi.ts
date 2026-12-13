import { translate } from '../data/profile'
import { emiEndpoint } from '../data/site.mjs'
import { localTopic, topics, restricted } from '../data/emi'

const lang = document.documentElement.lang === 'en' ? 'en' : 'es'
const t = translate(lang)
const entries = topics(lang)
const dialog = document.querySelector<HTMLDialogElement>('#emi')!
const button = (id: string) => document.querySelector<HTMLButtonElement>('#emi-' + id)!
const launcher = button('open')
const clear = button('reset')
const send = button('send')
const feed = document.querySelector<HTMLElement>('#emi-feed')!
const log = document.querySelector<HTMLElement>('#emi-log')!
const waiting = document.querySelector<HTMLElement>('#emi-wait')!
const questions = document.querySelector<HTMLElement>('#emi-prompts')!
const input = document.querySelector<HTMLInputElement>('#emi-input')!
const form = document.querySelector<HTMLFormElement>('#emi-form')!
const status = document.querySelector<HTMLElement>('#emi-status')!
const note = document.querySelector<HTMLElement>('#emi-note')!
const endpoint = emiEndpoint(location.origin)
let pending: AbortController | null = null
let previous = ''
let online = false
let checked = false
let retry = 0
const compact = matchMedia('(max-width: 915px)')
function place() {
  if (compact.matches) document.querySelector('.signature')!.after(launcher)
  else dialog.before(launcher)
}
place()
compact.addEventListener('change', place)
launcher.hidden = false

function mode(enabled: boolean) {
  online = enabled
  status.textContent = enabled ? t('Asistente de IA', 'AI assistant') : t('Guía del portafolio', 'Portfolio guide')
  note.textContent = enabled ? t('IA de Cloudflare. Evita enviar datos privados.', 'Cloudflare AI. Keep personal details private.')
    : t('Respuestas locales del portafolio.', 'Local answers from the portfolio.')
}
async function check() {
  if (checked || retry > Date.now()) return
  try {
    const r = await fetch(endpoint + '.json', { signal: AbortSignal.timeout(3200), cache: 'no-store' })
    checked = r.ok && (await r.json()).available === true
  } catch { checked = false }
  if (!checked) retry = Date.now() + 30000
  mode(checked)
}
// A mobile keyboard can resize the visual viewport without resizing the layout viewport.
function fitKeyboard() {
  const screen = window.visualViewport
  if (!screen || !dialog.open) return
  dialog.style.setProperty('--emi-visible', screen.height + 'px')
  dialog.style.setProperty('--emi-keyboard', Math.max(0, innerHeight - screen.height - screen.offsetTop) + 'px')
  feed.scrollTop = feed.scrollHeight
}
window.visualViewport?.addEventListener('resize', fitKeyboard)
window.visualViewport?.addEventListener('scroll', fitKeyboard)
launcher.onclick = () => {
  dialog.showModal()
  fitKeyboard()
  launcher.setAttribute('aria-expanded', 'true')
  if (!compact.matches) input.focus({preventScroll:true})
  else feed.focus({preventScroll:true})
  if (!log.childElementCount) feed.scrollTop = 0
  void check()
}
button('close').onclick = () => dialog.close()
dialog.addEventListener('close', () => {
  launcher.setAttribute('aria-expanded', 'false')
  launcher.focus({preventScroll:true})
})
dialog.onclick = event => { if (event.target === dialog) dialog.close() }
log.onclick = event => { if (event.target instanceof HTMLAnchorElement) dialog.close() }
function update() {
  send.disabled = !input.value.trim() || !!pending
  waiting.hidden = !pending
  input.readOnly = !!pending
  clear.disabled = !log.childElementCount
  feed.scrollTop = feed.scrollHeight
}
clear.onclick = () => {
  pending?.abort()
  pending = null
  log.replaceChildren()
  input.value = previous = ''
  questions.hidden = false
  update()
  feed.scrollTop = 0
  input.focus()
}
input.oninput = () => {
  send.disabled = !input.value.trim() || !!pending
  if (!checked && retry > 0 && Date.now() >= retry) void check()
}
function bubble(text: string, mine: boolean) {
  const item = document.createElement('div')
  item.className = mine ? 'emi-question' : 'emi-answer'
  item.dir = 'auto'
  item.textContent = text
  return item
}
async function ask(raw: string) {
  const question = raw.trim()
  if (!question || pending || question.length > 350) return
  questions.hidden = true
  input.value = ''
  const request = new AbortController()
  pending = request
  if (log.childElementCount >= 40) { log.firstChild?.remove(); log.firstChild?.remove() }
  log.append(bubble(question, true))
  update()
  if (!compact.matches) input.focus()
  else if (document.activeElement === input) input.blur()
  let topic = localTopic(entries, question, previous)
  let answer = topic.text
  let local = true
  const timer = setTimeout(() => request.abort(), 12000)
  try {
    if (online && !restricted(question)) {
      const r = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, lang, previous }), signal: request.signal,
      })
      if (!r.ok) throw Error('offline')
      const data = await r.json()
      const match = entries.find(entry => entry.id === data.id)
      if (match && typeof data.text === 'string' && data.text.trim() && data.text.length <= 560) {
        topic = match
        answer = data.text
        local = !data.ai
      }
    }
  } catch {
    if (request === pending) {
      checked = false
      mode(false)
      retry = Date.now() + 30000
      window.setTimeout(() => { if (dialog.open) void check() }, 31000)
    }
  } finally {
    clearTimeout(timer)
  }
  if (request !== pending) return
  const message = bubble(answer, false)
  const link = document.createElement('a')
  link.href = topic.href
  link.textContent = topic.label + ' ↗'
  message.append(link)
  if (local && online) {
    const source = document.createElement('small')
    source.textContent = t('Del portafolio', 'From the portfolio')
    message.append(source)
  }
  log.append(message)
  previous = topic.id
  pending = null
  update()
}
questions.querySelectorAll('button').forEach(button => {
  button.onclick = () => void ask(button.textContent || '')
})
form.onsubmit = event => {
  event.preventDefault()
  void ask(input.value)
}
