import { store } from '../store.js'

/**
 * <task-list> Web Component
 * Renders the shared task list and lets the user toggle/delete tasks.
 * Reacts in real time to store changes made by <task-input> (sibling).
 */
class TaskList extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        ul { list-style: none; padding: 0; margin: 0; }
        li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid #eee;
        }
        li.done span { text-decoration: line-through; color: #999; }
        span { flex: 1; font-size: 1rem; }
        input[type="checkbox"] { width: 1.1rem; height: 1.1rem; cursor: pointer; }
        button {
          background: none;
          border: none;
          color: #c44;
          cursor: pointer;
          font-size: 1.1rem;
          padding: 0 0.25rem;
        }
        button:hover { color: #a00; }
        .empty { color: #999; font-style: italic; }
        .summary { margin-top: 0.75rem; font-size: 0.85rem; color: #666; }
      </style>
      <ul></ul>
      <div class="summary"></div>
    `

    this._unsub = store.on('tasks', (tasks) => this.render(tasks))
    this.render(store.get('tasks') || [])
  }

  render(tasks) {
    const ul = this.shadowRoot.querySelector('ul')
    const summary = this.shadowRoot.querySelector('.summary')

    if (tasks.length === 0) {
      ul.innerHTML = `<li class="empty">No tasks yet — add one above.</li>`
      summary.textContent = ''
      return
    }

    ul.innerHTML = ''
    tasks.forEach((task) => {
      const li = document.createElement('li')
      if (task.done) li.classList.add('done')

      li.innerHTML = `
        <input type="checkbox" ${task.done ? 'checked' : ''}>
        <span>${task.text}</span>
        <button title="Delete">✕</button>
      `

      li.querySelector('input').addEventListener('change', () => {
        const updated = (store.get('tasks') || []).map(t =>
          t.id === task.id ? { ...t, done: !t.done } : t
        )
        store.set('tasks', updated)
      })

      li.querySelector('button').addEventListener('click', () => {
        const updated = (store.get('tasks') || []).filter(t => t.id !== task.id)
        store.set('tasks', updated)
      })

      ul.appendChild(li)
    })

    const done = tasks.filter(t => t.done).length
    summary.textContent = `${done}/${tasks.length} completed`
  }

  disconnectedCallback() {
    if (this._unsub) this._unsub()
  }
}

customElements.define('task-list', TaskList)
