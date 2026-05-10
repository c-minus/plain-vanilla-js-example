import '../components/task-input.js'
import '../components/task-list.js'
import { store } from '../store.js'

/**
 * Tasks page — two sibling Web Components on the same page
 * sharing data through the store in real time.
 */
export function renderTasks() {
  if (!store.get('tasks')) store.set('tasks', [])

  const app = document.getElementById('app')
  app.innerHTML = `
    <section class="fade-in">
      <h1>Tasks</h1>
      <p>Two <strong>Web Components</strong> (<code>&lt;task-input&gt;</code> and <code>&lt;task-list&gt;</code>)
         living as siblings on the same page, sharing state in real time via the store.</p>

      <div class="grid">
        <article>
          <header><strong>Add Task</strong> <small>— &lt;task-input&gt;</small></header>
          <task-input></task-input>
        </article>
        <article>
          <header><strong>Task List</strong> <small>— &lt;task-list&gt;</small></header>
          <task-list></task-list>
        </article>
      </div>

      <hr>
      <details>
        <summary>How it works</summary>
        <ul>
          <li>Each component is a <strong>Custom Element</strong> with <strong>Shadow DOM</strong> (encapsulated styles)</li>
          <li>They don't know about each other — no imports, no refs, no parent wiring</li>
          <li><code>&lt;task-input&gt;</code> writes to <code>store.set('tasks', [...])</code></li>
          <li><code>&lt;task-list&gt;</code> subscribes via <code>store.on('tasks', fn)</code> and re-renders</li>
          <li>Both clean up subscriptions in <code>disconnectedCallback</code> (lifecycle hook)</li>
        </ul>
      </details>
    </section>
  `
}
