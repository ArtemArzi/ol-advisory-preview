const preferences = (() => {
  const root = document.documentElement
  const query = new URLSearchParams(location.search)
  const appearance = matchMedia('(prefers-color-scheme: dark)')
  const values = { lang: ['ru', 'en'], theme: ['light', 'dark'] }
  const choice = {}
  for (const [key, allowed] of Object.entries(values)) {
    const incoming = query.get(key)
    if (allowed.includes(incoming)) {
      choice[key] = incoming
    } else {
      try {
        const saved = localStorage.getItem('ol.' + key)
        if (allowed.includes(saved)) choice[key] = saved
      } catch {}
    }
  }
  const apply = () => {
    root.lang = choice.lang || (navigator.language.startsWith('ru') ? 'ru' : 'en')
    root.dataset.theme = choice.theme || (appearance.matches ? 'dark' : 'light')
  }
  apply()
  function link(target) {
    const url = new URL(target, location.href)
    for (const [key, value] of Object.entries(choice)) url.searchParams.set(key, value)
    return url.href
  }
  function set(key, value) {
    if (!values[key].includes(value)) return
    choice[key] = value
    apply()
    try { localStorage.setItem('ol.' + key, value) } catch {}
    try { history.replaceState(history.state, '', link(location.href)) } catch {}
  }
  return { appearance, apply, set, link }
})()
