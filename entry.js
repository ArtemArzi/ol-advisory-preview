;(() => {
  const params = new URLSearchParams(location.search)
  const requested = params.get('lang')
  let stored
  try {
    stored = localStorage.getItem('ol.lang')
  } catch {}
  const language =
    [requested, stored].find((v) => ['ru', 'en'].includes(v)) ||
    (navigator.language.startsWith('ru') ? 'ru' : 'en')
  const legacy = location.pathname.split('/').pop().split('.')[0]
  const slug = legacy === 'service' ? params.get('practice') : legacy
  const section = ['companies', 'funds', 'licensing', 'banking'].includes(slug)
  const target = new URL(
    language + '/' + (section ? 'services/' + slug + '/' : ''),
    document.currentScript.src,
  )
  const theme = params.get('theme')
  if (['dark', 'light'].includes(theme)) target.searchParams.set('theme', theme)
  if (legacy === 'service' && !section) target.hash = 'practices'
  else if (/^#(main|practices|coverage|process|insights|consultation|faq-[a-z0-9-]+)$/.test(location.hash))
    target.hash = location.hash
  location.replace(target.href)
})()
