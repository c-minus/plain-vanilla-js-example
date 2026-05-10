/**
 * ~30-line hash-free SPA router using the History API.
 * Supports path params like /users/:id.
 */

const routes = []

export function addRoute(path, handler) {
  routes.push({ path, handler })
}

export function navigate(path) {
  history.pushState(null, '', path)
  resolve()
}

export function resolve() {
  const current = location.pathname

  for (const route of routes) {
    const params = matchRoute(route.path, current)
    if (params !== null) {
      route.handler(params)
      return
    }
  }
}

function matchRoute(pattern, path) {
  const patternParts = pattern.split('/').filter(Boolean)
  const pathParts = path.split('/').filter(Boolean)

  if (patternParts.length !== pathParts.length) return null

  const params = {}
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) {
      params[patternParts[i].slice(1)] = pathParts[i]
    } else if (patternParts[i] !== pathParts[i]) {
      return null
    }
  }
  return params
}

function initRouter() {
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('[data-route]')
    if (!anchor) return
    e.preventDefault()
    navigate(anchor.getAttribute('href'))
  })

  window.addEventListener('popstate', resolve)
}

initRouter()
