import { addRoute, resolve } from './router.js'
import { store } from './store.js'
import { renderHome } from './pages/home.js'
import { renderUsers } from './pages/users.js'
import { renderUserDetail } from './pages/user-detail.js'
import { renderCounter } from './pages/counter.js'

let cleanup = null

function mount(renderFn) {
  return (params) => {
    if (typeof cleanup === 'function') cleanup()
    cleanup = renderFn(params) ?? null
  }
}

addRoute('/', mount(renderHome))
addRoute('/users', mount(renderUsers))
addRoute('/users/:id', mount(renderUserDetail))
addRoute('/counter', mount(renderCounter))

store.on('notification', (msg) => {
  const bar = document.getElementById('notification-bar')
  if (!bar || !msg) return
  bar.textContent = msg
  setTimeout(() => { bar.textContent = '' }, 3000)
})

resolve()
