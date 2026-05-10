import { store } from '../store.js'

/**
 * Counter page.
 * Demonstrates shared state (store) + child→parent via custom DOM events.
 */
export function renderCounter() {
  const app = document.getElementById('app')
  const count = store.get('counter') ?? 0

  app.innerHTML = `
    <section class="fade-in">
      <h1>Counter</h1>
      <p>This value is <strong>shared state</strong> — navigate to Home to see it there too.</p>

      <div class="counter-display" id="counter-value">${count}</div>

      <div class="counter-controls">
        <button id="dec-btn" class="secondary">− 1</button>
        <button id="reset-btn" class="contrast">Reset</button>
        <button id="inc-btn">+ 1</button>
      </div>

      <hr>
      <h2>Child → Parent via Custom Events</h2>
      <p>The log below listens for a custom <code>counter-changed</code> DOM event bubbled up from the buttons.</p>
      <pre id="event-log" style="max-height:200px;overflow:auto"></pre>
    </section>
  `

  const display = document.getElementById('counter-value')
  const log = document.getElementById('event-log')

  function update(newVal) {
    store.set('counter', newVal)
    display.textContent = newVal

    display.dispatchEvent(new CustomEvent('counter-changed', {
      bubbles: true,
      detail: { value: newVal, time: new Date().toLocaleTimeString() }
    }))
  }

  document.getElementById('inc-btn').addEventListener('click', () => {
    update((store.get('counter') ?? 0) + 1)
  })
  document.getElementById('dec-btn').addEventListener('click', () => {
    update((store.get('counter') ?? 0) - 1)
  })
  document.getElementById('reset-btn').addEventListener('click', () => {
    update(0)
  })

  app.addEventListener('counter-changed', (e) => {
    log.textContent += `[${e.detail.time}] Counter → ${e.detail.value}\n`
    log.scrollTop = log.scrollHeight
  })
}
