export {}
const studio = document.querySelector<HTMLElement>('.studio')!
const swatches = studio.querySelectorAll<HTMLButtonElement>('[data-ink]')
swatches.forEach((swatch) => {
  swatch.onclick = () => {
    studio.style.setProperty('--paint-ink', swatch.dataset.ink!)
    swatches.forEach((button) => button.setAttribute('aria-pressed', String(button === swatch)))
  }
})
const kitten = studio.querySelector<HTMLButtonElement>('.kitten')!
const reply = kitten.querySelector('small')!
const pupils = kitten.querySelector<SVGGElement>('.pupils')!
const messages = document.documentElement.lang === 'es' ? ['¡Miau!', 'Prrrr…', '♡'] : ['Meow!', 'Purrr…', '♡']
let n = 0
let timeout: number
kitten.onclick = () => {
  clearTimeout(timeout)
  reply.textContent = messages[n++ % messages.length]
  kitten.classList.add('happy')
  timeout = window.setTimeout(() => {
    reply.textContent = ''
    kitten.classList.remove('happy')
  }, 2400)
}
const reset = () => pupils.removeAttribute('transform')
document.addEventListener('motionchange', reset)
studio.addEventListener('pointerleave', reset)
studio.addEventListener('pointermove', (e) => {
  if (document.documentElement.dataset.motion !== 'on' || e.pointerType !== 'mouse') return
  const rect = kitten.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width * 0.5
  const y = e.clientY - rect.top - rect.height * 0.51
  const d = Math.max(60, Math.hypot(x, y))
  pupils.setAttribute('transform', 'translate(' + (x / d) * 3 + ' ' + (y / d) * 3 + ')')
})
