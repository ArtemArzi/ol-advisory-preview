const one = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const page = document.body.dataset.page
const menu = one('#navigation')
const drawer = one('#consult')
const header = one('header')
const root = document.documentElement
const russian = JSON.parse(one('#ru').textContent)
const translated = (english, ru) => root.lang === 'ru' ? ru : english
const bindings = []
const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT)
while (walker.nextNode()) {
  const node = walker.currentNode
  const original = node.data
  const phrase = original.trim()
  if (!Object.hasOwn(russian, phrase) || node.parentElement.closest('script, svg')) continue
  const localized = original.replace(phrase, russian[phrase])
  bindings.push(() => { node.data = translated(original, localized) })
}
for (const element of all('[aria-label], [placeholder]')) {
  for (const attribute of ['aria-label', 'placeholder']) {
    const original = element.getAttribute(attribute)
    if (original && Object.hasOwn(russian, original)) {
      bindings.push(() => element.setAttribute(attribute, translated(original, russian[original])))
    }
  }
}
const destinations = all('a[href*=".html"]').map(link => [link, link.getAttribute('href')])
function syncControls() {
  for (const [link, path] of destinations) link.href = preferences.link(path)
  for (const button of all('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === root.lang))
  }
  const themeAction = root.dataset.theme === 'dark'
    ? translated('Switch to light theme', 'Включить светлую тему')
    : translated('Switch to dark theme', 'Включить тёмную тему')
  for (const button of all('[data-theme-toggle]')) {
    button.setAttribute('aria-label', themeAction)
    button.title = themeAction
  }
}

const sections = all('.head nav a[href^="#"]').map(link => ({
  section: one(link.hash),
  links: [link, menu.querySelector('nav a[href="' + link.hash + '"]')]
}))
let currentSection
function updateHeader() {
  header.classList.toggle('solid', window.scrollY > 24)
  const guide = header.offsetHeight + Math.min(innerHeight * .25, 160)
  const active = sections.find(({ section }) => {
    const bounds = section.getBoundingClientRect()
    return bounds.top <= guide && bounds.bottom > guide
  })
  if (active === currentSection) return
  for (const link of currentSection?.links || []) link.removeAttribute('aria-current')
  for (const link of active?.links || []) link.setAttribute('aria-current', 'location')
  currentSection = active
}
updateHeader()
addEventListener('scroll', updateHeader, { passive: true })
addEventListener('resize', updateHeader)
new ResizeObserver(updateHeader).observe(one('main'))

one('.menu').addEventListener('click', () => menu.showModal())
for (const dialog of [menu, drawer]) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target === dialog && event.clientX < dialog.getBoundingClientRect().left) dialog.close()
  })
}
menu.querySelectorAll('nav a, .brand').forEach(link => link.addEventListener('click', () => menu.close()))

const scenes = all('[data-backdrop]')
const rail = one('.rail')
let pendingScene
function preview(key) {
  clearTimeout(pendingScene)
  pendingScene = setTimeout(() => {
    for (const scene of scenes) scene.classList.toggle('active', scene.dataset.backdrop === key)
  }, key ? 90 : 0)
}
for (const link of rail.querySelectorAll('a')) {
  link.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') preview(link.dataset.scene)
  })
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) preview(link.dataset.scene)
  })
}
rail.addEventListener('pointerleave', () => preview(rail.querySelector(':focus-visible')?.dataset.scene))
rail.addEventListener('focusout', event => {
  if (!rail.contains(event.relatedTarget)) preview()
})

for (const panel of all('.options details')) {
  panel.addEventListener('toggle', () => {
    if (!panel.open) return
    const active = panel.querySelector('[data-enquire]').dataset.enquire
    for (const img of all('[data-practice]')) img.classList.toggle('active', img.dataset.practice === active)
  })
}

const groups = all('.group')
const filters = all('[data-filter]')
const serviceFilter = one('#service-filter')
const directory = one('.directory')
const search = one('#search')
const clear = one('#clear')
const statusLine = one('.results')
const simplify = value => value.toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/\bsaint\b/g, 'st').replace(/[^a-zа-я0-9]/g, '')
const aliases = {
  'United Kingdom': 'UK Britain GB Великобритания',
  'United States': 'USA US США',
  'United Arab Emirates': 'UAE ОАЭ',
  'British Virgin Islands': 'BVI БВО'
}
const places = groups.map(group => ({
  group,
  rows: [...group.querySelectorAll('li')].map(row => {
    const label = row.textContent.trim()
    const base = label.split(' (')[0]
    return { row, names: [label, russian[label], russian[base] || ''].map(simplify) }
  })
}))
let filter = page
function refresh(keepOpen = false) {
  const raw = search.value.trim()
  const query = simplify(raw)
  const country = Object.keys(aliases).find(name => aliases[name].toLowerCase().split(' ').includes(query))
  const term = country ? simplify(country) : query
  clear.hidden = !search.value
  directory.classList.toggle('searching', Boolean(raw))
  let total = 0
  for (const { group, rows } of places) {
    let count = 0
    for (const { row, names } of rows) {
      const match = !raw || (term && names.some(name => name.includes(term)))
      row.hidden = !match
      if (match) count++
    }
    group.classList.toggle('single', count === 1)
    group.hidden = !count || Boolean(filter && filter !== group.dataset.key)
    if (!keepOpen) group.open = !group.hidden && Boolean(filter || raw)
    group.querySelector('.total').textContent = count
    if (!group.hidden) total += count
  }
  statusLine.textContent = !total ? translated('No matches here. Try another name or ask about a different location.', 'Совпадений нет. Попробуйте другое название или обсудите другую юрисдикцию.')
    : raw ? translated(total + (total === 1 ? ' match' : ' matches'), 'Найдено совпадений: ' + total) : ''
  one('.other [data-enquire]').dataset.enquire = filter
}
function selectFilter(value) {
  filter = value
  for (const option of filters) option.setAttribute('aria-pressed', String(option.dataset.filter === filter))
  serviceFilter.value = filter
  refresh()
}
for (const button of filters) button.addEventListener('click', () => selectFilter(button.dataset.filter))
serviceFilter?.addEventListener('change', () => selectFilter(serviceFilter.value))
function keepMatchesInView() {
  if (!search.value.trim() || document.activeElement !== search || !matchMedia('(max-width: 760px)').matches) return
  const viewport = window.visualViewport
  const bottom = (viewport?.height ?? innerHeight) + (viewport?.offsetTop ?? 0)
  if (search.getBoundingClientRect().bottom + 256 > bottom) {
    search.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
}
search.addEventListener('input', () => {
  refresh()
  keepMatchesInView()
})
window.visualViewport?.addEventListener('resize', keepMatchesInView)
search.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) {
    const first = one('.group:not([hidden])[open] li:not([hidden]) [data-place]')
    if (first) first.focus()
  }
})
clear.addEventListener('click', () => {
  search.value = ''
  refresh()
  search.focus()
})

const enquiry = one('#enquiry')
const form = one('form')
const review = one('#review')
const service = one('#service')
const locationField = one('#place')
const message = one('#message')
const showForm = () => {
  form.hidden = false
  review.hidden = true
  review.querySelector('dl').replaceChildren()
}
service.value = page
let selectedPlace = null
locationField.addEventListener('input', () => { selectedPlace = null })
function releaseSelection() {
  if (selectedPlace) locationField.value = ''
  selectedPlace = null
}
service.addEventListener('change', releaseSelection)
drawer.addEventListener('close', () => {
  if (!drawer.open) one('#form-home').append(enquiry)
})
for (const link of all('[data-enquire], [data-place]')) {
  link.addEventListener('click', event => {
    event.preventDefault()
    const group = link.closest('.group')
    if (menu.open) menu.close()
    if (!link.hasAttribute('data-resume')) {
      showForm()
      if (group) {
        selectedPlace = link
        locationField.value = link.textContent.trim()
        service.value = group.dataset.group
      } else {
        const key = link.dataset.enquire
        const related = groups.some(item => item.dataset.key === key && item.dataset.group === service.value)
        if (link.closest('.other') || (!related && key !== service.value)) {
          releaseSelection()
          service.value = key
        }
      }
    }
    drawer.append(enquiry)
    drawer.showModal()
    drawer.scrollTop = 0
  })
}
const errors = new Map([
  [one('#name'), ['Enter your name.', 'Укажите имя.']],
  [one('#email'), ['Enter a valid email address.', 'Укажите корректный адрес электронной почты.']],
  [message, ['Please describe your project.', 'Кратко опишите задачу.']],
  [one('.tick input'), ['Confirm you understand this is a demo.', 'Подтвердите, что это демонстрационная форма.']]
])
function validate(input) {
  input.setCustomValidity('')
  if (!input.validity.valid || (input.type !== 'checkbox' && !input.value.trim())) {
    input.setCustomValidity(translated(...errors.get(input)))
  }
}
for (const input of errors.keys()) {
  input.addEventListener('input', () => validate(input))
  input.addEventListener('invalid', () => validate(input))
}
form.addEventListener('submit', event => {
  event.preventDefault()
  for (const input of errors.keys()) validate(input)
  if (!form.reportValidity()) return
  renderReview()
  review.querySelector('h3').focus()
})
function renderReview() {
  const entries = [
    [translated('Service', 'Услуга'), service.selectedOptions[0].textContent],
    [translated('Jurisdiction', 'Юрисдикция'), locationField.value.trim() || translated('Undecided', 'Пока не выбрана')],
    [translated('Name', 'Имя'), one('#name').value.trim()],
    [translated('Email', 'Электронная почта'), one('#email').value.trim()],
    [translated('Project', 'Проект'), message.value.trim()]
  ]
  const summary = review.querySelector('dl')
  summary.replaceChildren()
  for (const [title, value] of entries) {
    const label = document.createElement('dt')
    const description = document.createElement('dd')
    label.textContent = title
    description.textContent = value
    summary.append(label, description)
  }
  review.hidden = false
  form.hidden = true
}
one('#edit').addEventListener('click', () => {
  showForm()
  service.focus()
})
one('#reset').addEventListener('click', () => {
  form.reset()
  selectedPlace = null
  for (const input of errors.keys()) input.setCustomValidity('')
  service.value = page
  showForm()
  service.focus()
})
function translatePage() {
  for (const bind of bindings) bind()
  const collator = new Intl.Collator(root.lang)
  for (const { group, rows } of places) {
    const order = rows.map(entry => entry.row)
    if (root.lang === 'ru') order.sort((a, b) => collator.compare(a.textContent, b.textContent))
    group.querySelector('ul').append(...order)
  }
  if (selectedPlace) locationField.value = selectedPlace.textContent.trim()
  for (const input of errors.keys()) {
    if (input.validity.customError) validate(input)
  }
  if (!review.hidden) renderReview()
  refresh(true)
  syncControls()
}
for (const button of all('[data-lang]')) {
  button.addEventListener('click', () => {
    preferences.set('lang', button.dataset.lang)
    translatePage()
  })
}
for (const button of all('[data-theme-toggle]')) {
  button.addEventListener('click', () => {
    preferences.set('theme', root.dataset.theme === 'dark' ? 'light' : 'dark')
    syncControls()
  })
}
preferences.appearance.addEventListener('change', () => {
  preferences.apply()
  syncControls()
})
translatePage()
one('fieldset').disabled = false
document.documentElement.classList.add('ready')
