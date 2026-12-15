const key = new URLSearchParams(location.search).get('practice')
const page = ['companies', 'funds', 'licensing', 'banking'].includes(key) ? key + '.html' : 'index.html#practices'
location.replace(preferences.link(page))
