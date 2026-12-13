export {}
const root = document.documentElement
const motion = document.querySelector<HTMLButtonElement>('.motion')!
const media = matchMedia('(prefers-reduced-motion: reduce)')
function setMotion(enabled: boolean) {
  root.dataset.motion = enabled ? 'on' : 'off'
  motion.title = (enabled ? motion.dataset.pause : motion.dataset.play)!
  motion.setAttribute('aria-label', motion.title)
  document.dispatchEvent(new Event('motionchange'))
}
setMotion(root.dataset.motion ? root.dataset.motion === 'on' : !media.matches)
motion.onclick = () => {
  setMotion(root.dataset.motion !== 'on')
  try {
    localStorage.setItem('er-motion', root.dataset.motion!)
  } catch {}
}
media.addEventListener('change', (e) => setMotion(!e.matches))
const bar = document.querySelector<HTMLElement>('.bar')!
const menu = document.querySelector('#menu')!
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!
function openMenu(open: boolean) {
  menu.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
  if (open) menu.querySelector('a')?.focus()
}
toggle.onclick = () => openMenu(!menu.classList.contains('open'))
bar.addEventListener('focusout', (e) => {
  const next = e.relatedTarget
  if (next instanceof Node && !menu.contains(next) && !toggle.contains(next)) openMenu(false)
})
document.addEventListener('click', (e) => {
  if (e.target instanceof Element && !e.target.closest('.menu-toggle')) openMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    openMenu(false)
    toggle.focus()
  }
})
const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-spy]'))
if (sections.length) {
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-section],.contact-link')
  let current = ''
  const spy = () => {
    const id = sections.filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4).pop()?.id || 'inicio'
    const active = scrollY + innerHeight >= root.scrollHeight - 4 ? 'contacto' : id
    if (active === current) return
    current = active
    navLinks.forEach((a) => {
      if ((a.dataset.section || 'contacto') === active) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    })
  }
  spy()
  window.addEventListener('scroll', spy, { passive: true })
  window.addEventListener('resize', spy)
}
const dialog = document.querySelector<HTMLDialogElement>('#viewer')!
const caption = document.querySelector('#caption')!
const frame = document.querySelector<HTMLElement>('#enlarged')!
const prev = dialog.querySelector<HTMLButtonElement>('.prev')!
const next = dialog.querySelector<HTMLButtonElement>('.next')!
let group: HTMLAnchorElement[] = [],
  index = 0
function show(n: number) {
  index = (n + group.length) % group.length
  const a = group[index]
  const img = new Image()
  img.src = a.href
  img.alt = a.querySelector('img')!.alt
  frame.replaceChildren(img)
  frame.scrollTop = 0
  if (a.dataset.group === 'triple-b') {
    frame.tabIndex = 0
    frame.setAttribute('aria-label', img.alt)
    frame.setAttribute('role', 'region')
  } else {
    frame.removeAttribute('tabindex')
    frame.removeAttribute('aria-label')
    frame.removeAttribute('role')
  }
  caption.textContent = img.alt + (group.length > 1 ? '   ·   ' + (index + 1) + ' / ' + group.length : '')
  prev.hidden = next.hidden = group.length <= 1
}
const photos = Array.from(document.querySelectorAll<HTMLAnchorElement>('.photo'))
photos.forEach(
  (a) =>
    (a.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      group = photos.filter((p) => p.dataset.group === a.dataset.group && p.getClientRects().length > 0)
      show(group.indexOf(a))
      dialog.showModal()
    }),
)
dialog.querySelector<HTMLButtonElement>('.close')!.onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target instanceof Element && e.target.matches('.view-content,dialog')) dialog.close()
}
dialog.onclose = () => frame.replaceChildren()
prev.onclick = () => show(index - 1)
next.onclick = () => show(index + 1)
dialog.onkeydown = (e) => {
  if (e.key === 'ArrowRight') show(index + 1)
  if (e.key === 'ArrowLeft') show(index - 1)
}
const copy = document.querySelector<HTMLButtonElement>('[data-copy]')
if (copy) {
  let reset: number
  copy.onclick = async () => {
    const address = copy.dataset.copy!
    const label = copy.querySelector('span')!
    try {
      await navigator.clipboard.writeText(address)
      label.textContent = copy.dataset.copied!
      copy.classList.add('done')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.querySelector('#email')!)
      getSelection()?.removeAllRanges()
      getSelection()?.addRange(range)
      label.textContent = copy.dataset.fallback!
    }
    clearTimeout(reset)
    reset = window.setTimeout(() => {
      label.textContent = copy.dataset.label!
      copy.classList.remove('done')
    }, 3000)
  }
}
