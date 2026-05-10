import { addRoute, resolve } from './router.js'
import { store } from './store.js'
import { renderHome } from './pages/home.js'
import { renderUsers } from './pages/users.js'
import { renderUserDetail } from './pages/user-detail.js'
import { renderCounter } from './pages/counter.js'
import { renderTasks } from './pages/tasks.js'
import { renderDirectComms } from './pages/direct-comms.js'
import { renderTwoWay } from './pages/two-way.js'
import { renderStressTest } from './pages/stress-test.js'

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
addRoute('/tasks', mount(renderTasks))
addRoute('/direct', mount(renderDirectComms))
addRoute('/two-way', mount(renderTwoWay))
addRoute('/stress', mount(renderStressTest))

store.on('notification', (msg) => {
  const bar = document.getElementById('notification-bar')
  if (!bar || !msg) return
  bar.textContent = msg
  setTimeout(() => { bar.textContent = '' }, 3000)
})

resolve()
