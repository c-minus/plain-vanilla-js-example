import { store } from '../store.js'

export function renderHome() {
  const app = document.getElementById('app')
  const count = store.get('counter') ?? 0

  app.innerHTML = `
    <section class="fade-in">
      <h1>Welcome</h1>
      <p>This entire app is built with <strong>zero frameworks</strong> — just vanilla JavaScript, ES modules, and Pico CSS.</p>

      <h2>What's demonstrated here</h2>
      <ul>
        <li><strong>Router</strong> — SPA navigation via History API (~30 lines)</li>
        <li><strong>Shared state</strong> — a pub/sub store that any component can read/write</li>
        <li><strong>Fetch</strong> — real HTTP calls to a local JSON "API"</li>
        <li><strong>Parent → Child communication</strong> — passing data down via function args</li>
        <li><strong>Child → Parent communication</strong> — callbacks &amp; custom events</li>
        <li><strong>Component communication via shared state</strong> — counter value visible across pages</li>
        <li><strong>Web Components</strong> — real Custom Elements with Shadow DOM (see Tasks page)</li>
        <li><strong>Sibling components</strong> — two components on one page, sharing data in real time</li>
      </ul>

      <p>Current counter value (shared state): <strong id="home-counter">${count}</strong></p>
    </section>
  `

  const unsub = store.on('counter', (val) => {
    const el = document.getElementById('home-counter')
    if (el) el.textContent = val
  })

  return unsub
}
