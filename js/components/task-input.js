import { store } from '../store.js'

/**
 * <task-input> Web Component
 * Lets the user type a task and add it to the shared store.
 * Demonstrates: Custom Element, Shadow DOM, child→shared-state communication.
 */
class TaskInput extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        form { display: flex; gap: 0.5rem; }
        input {
          flex: 1;
          padding: 0.5rem 0.75rem;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 1rem;
        }
        button {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 4px;
          background: #1095c1;
          color: white;
          font-size: 1rem;
          cursor: pointer;
        }
        button:hover { background: #0b7a9e; }
        .count { font-size: 0.85rem; color: #666; margin-top: 0.5rem; }
      </style>
      <form>
        <input type="text" placeholder="Add a task…" autofocus>
        <button type="submit">Add</button>
      </form>
      <div class="count"></div>
    `

    const form = this.shadowRoot.querySelector('form')
    const input = this.shadowRoot.querySelector('input')
    const count = this.shadowRoot.querySelector('.count')

    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const text = input.value.trim()
      if (!text) return

      const tasks = store.get('tasks') || []
      store.set('tasks', [...tasks, { id: Date.now(), text, done: false }])
      input.value = ''
    })

    this._unsub = store.on('tasks', (tasks) => {
      count.textContent = `${tasks.length} task${tasks.length !== 1 ? 's' : ''} total`
    })

    const tasks = store.get('tasks') || []
    count.textContent = `${tasks.length} task${tasks.length !== 1 ? 's' : ''} total`
  }

  disconnectedCallback() {
    if (this._unsub) this._unsub()
  }
}

customElements.define('task-input', TaskInput)
