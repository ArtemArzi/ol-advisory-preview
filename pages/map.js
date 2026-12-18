const { routes, base, journal } = JSON.parse(document.getElementById('map-data').textContent)

const root = document.documentElement
const params = new URL(location.href).searchParams
let lang = params.get('lang') === 'en' ? 'en' : 'ru'
let theme = ['dark', 'light'].includes(params.get('theme'))
  ? params.get('theme')
  : matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
const t = (a, b) => (lang === 'ru' ? a : b)
const titles = {
  HOME: ['Главная', 'Home'],
  CO: ['Регистрация компаний', 'Company formation'],
  UAE: ['ОАЭ', 'United Arab Emirates'],
  CY: ['Кипр', 'Cyprus'],
  SG: ['Сингапур', 'Singapore'],
  HK: ['Гонконг', 'Hong Kong'],
  FO: ['Частные фонды и трасты', 'Private foundations and trusts'],
  FD: ['Частные фонды', 'Private foundations'],
  TR: ['Международные трасты', 'International trusts'],
  LI: ['Лицензирование', 'Licensing'],
  IG: ['iGaming', 'iGaming'],
  CR: ['Криптосервисы', 'Crypto services'],
  BA: ['Банковские счета', 'Bank accounts'],
  BP: ['Личные счета', 'Personal accounts'],
  BC: ['Корпоративные счета', 'Corporate accounts'],
  PR: ['Обработка данных', 'Data privacy'],
}
const arrow =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>'
const choice = (key, value, label) =>
  '<button type="button" data-' +
  key +
  '="' +
  value +
  '" aria-pressed="' +
  ((key === 'locale' ? lang : theme) === value) +
  '">' +
  label +
  '</button>'
const escapeText = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const image = (key) => '<img alt="" src="' + base + '/assets/images/' + escapeText(key) + '.webp' + '">'
const groups = [
  ['companies', 'CO', 'UAE', 'CY', 'SG', 'HK'],
  ['funds', 'FO', 'FD', 'TR'],
  ['licensing', 'LI', 'IG', 'CR'],
  ['banking', 'BA', 'BP', 'BC'],
]
function link(id, kind = '', photo = '', title = t(...titles[id])) {
  return (
    '<a target="_blank" rel="noopener" class="' +
    kind +
    '" data-id="' +
    escapeText(id) +
    '" href="' +
    escapeText(routes[lang][id]) +
    '?theme=' +
    theme +
    '">' +
    (photo ? image(photo) : '') +
    '<span>' +
    escapeText(title) +
    '</span>' +
    arrow +
    '</a>'
  )
}
const index = document.createElement('div')
index.id = 'ol-index'
document.body.append(index)
function paint() {
  root.lang = lang
  root.dataset.theme = theme
  document.title = 'OL Advisory · ' + t('Все страницы', 'All pages')
  index.innerHTML =
    '<div class="top"><div class="mark"><svg viewBox="0 0 46 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><ellipse cx="17" cy="20" rx="14.8" ry="17" stroke-width="2.6"></ellipse><path d="M21 3h12M27 3v33h16l1-7" stroke-width="2.7"></path></svg>OL Advisory</div><div class="controls"><div role="group" aria-label="' +
    t('Язык', 'Language') +
    '">' +
    choice('locale', 'ru', 'RU') +
    choice('locale', 'en', 'EN') +
    '</div><div role="group" aria-label="' +
    t('Тема', 'Theme') +
    '">' +
    choice('mode', 'light', t('Светлая', 'Light')) +
    choice('mode', 'dark', t('Тёмная', 'Dark')) +
    '</div></div></div>' +
    '<main><h1>' +
    t('Все страницы', 'All pages') +
    '</h1><p>' +
    t(
      'Выберите язык и тему. Страницы откроются в новых вкладках.',
      'Choose a language and theme. Each page opens in a new tab.',
    ) +
    '</p>' +
    link('HOME', 'cover', 'limestone-colonnade') +
    '<div class="sections">' +
    groups
      .map(
        ([photo, id, ...children]) =>
          '<section>' +
          link(id, 'primary', photo) +
          children.map((k) => link(k, 'child')).join('') +
          '</section>',
      )
      .join('') +
    '</div><section class="sections journal">' +
    journal[lang].map(({ id, title, image }) => link(id, 'primary', image, title)).join('') +
    '</section></main>' +
    '<aside>' +
    link('PR', 'privacy') +
    '<p>' +
    t(
      'Версия для согласования. Форма не отправляет данные.',
      'Preview for review. The form does not send data.',
    ) +
    '</p></aside>'
}
index.addEventListener('click', (event) => {
  const button = event.target.closest('button')
  if (!button) return
  const field = button.hasAttribute('data-locale') ? 'locale' : 'mode'
  const value = button.dataset[field]
  if (field === 'locale') lang = value
  else theme = value
  history.replaceState(null, '', location.pathname + '?lang=' + lang + '&theme=' + theme)
  paint()
  index.querySelector('[data-' + field + '="' + value + '"]').focus({ preventScroll: true })
})
paint()
