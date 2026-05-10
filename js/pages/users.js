import { getUsers } from '../api.js'
import { navigate } from '../router.js'
import { store } from '../store.js'

/**
 * Users list page.
 * Demonstrates: fetch, rendering a list, child→parent via callbacks,
 * and navigating programmatically.
 */
export async function renderUsers() {
  const app = document.getElementById('app')
  app.innerHTML = `<article aria-busy="true">Loading users…</article>`

  try {
    const users = await getUsers()

    store.set('notification', `Loaded ${users.length} users from /api/users.json`)

    app.innerHTML = `
      <section class="fade-in">
        <h1>Users</h1>
        <p>Fetched from <code>/api/users.json</code> via <code>fetch()</code>.</p>
        <div class="grid" id="user-grid"></div>
      </section>
    `

    const grid = document.getElementById('user-grid')
    users.forEach(user => grid.appendChild(createUserCard(user, onUserClick)))

  } catch (err) {
    app.innerHTML = `<article><p>Error: ${err.message}</p></article>`
  }
}

/** Parent passes this callback down — child→parent communication. */
function onUserClick(userId) {
  navigate(`/users/${userId}`)
}

/** Creates a single user card element. Parent→child: data passed as argument. */
function createUserCard(user, onClick) {
  const card = document.createElement('article')
  card.className = 'user-card'
  card.innerHTML = `
    <header>
      <strong>${user.name}</strong>
      <span class="badge">${user.role}</span>
    </header>
    <p>${user.email}</p>
  `
  card.addEventListener('click', () => onClick(user.id))
  return card
}
