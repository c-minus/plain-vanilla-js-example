import { getUserById } from '../api.js'
import { navigate } from '../router.js'

export async function renderUserDetail(params) {
  const app = document.getElementById('app')
  app.innerHTML = `<article aria-busy="true">Loading user…</article>`

  const user = await getUserById(params.id)

  if (!user) {
    app.innerHTML = `
      <article class="fade-in">
        <h2>User not found</h2>
        <p>No user with ID ${params.id}.</p>
        <button id="back-btn">← Back to users</button>
      </article>
    `
    document.getElementById('back-btn').addEventListener('click', () => navigate('/users'))
    return
  }

  app.innerHTML = `
    <article class="fade-in">
      <header>
        <h2>${user.name}</h2>
        <span class="badge">${user.role}</span>
      </header>
      <p><strong>Email:</strong> ${user.email}</p>
      <p>${user.bio}</p>
      <button id="back-btn">← Back to users</button>
    </article>
  `

  document.getElementById('back-btn').addEventListener('click', () => navigate('/users'))
}
