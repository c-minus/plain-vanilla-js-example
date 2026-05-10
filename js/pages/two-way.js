import '../components/bound-input.js'

/**
 * Two-Way Binding page.
 *
 * A model object ↔ multiple <bound-input> components.
 * - Typing in any input updates the model (UI → model)
 * - Clicking "Reset" or "Randomize" updates the model, which updates the inputs (model → UI)
 * - The live JSON preview proves the model is always in sync
 */
export function renderTwoWay() {
  const model = {
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice@example.com'
  }

  const app = document.getElementById('app')

  app.innerHTML = `
    <section class="fade-in">
      <h1>Two-Way Binding</h1>
      <p>Each <code>&lt;bound-input&gt;</code> is bound to a field on the model.
         Type to update the model. Click buttons to update the model programmatically — inputs react.</p>

      <div class="grid">
        <article>
          <header><strong>Form (bound inputs)</strong></header>
          <bound-input label="First Name" field-name="firstName"></bound-input>
          <bound-input label="Last Name" field-name="lastName"></bound-input>
          <bound-input label="Email" field-name="email"></bound-input>
          <div class="two-way-controls">
            <button id="reset-btn" class="secondary">Reset to defaults</button>
            <button id="random-btn" class="contrast">Randomize</button>
          </div>
        </article>
        <article>
          <header><strong>Live Model (read-only mirror)</strong></header>
          <pre id="model-json" style="margin:0"></pre>
          <hr>
          <p id="greeting"></p>
        </article>
      </div>

      <hr>
      <details>
        <summary>How two-way binding works here</summary>
        <ol>
          <li>The parent holds a plain <code>model</code> object: <code>{ firstName, lastName, email }</code></li>
          <li>On page load, the parent sets each <code>&lt;bound-input&gt;.value = model[field]</code> → <strong>model → UI</strong></li>
          <li>When the user types, <code>&lt;bound-input&gt;</code> fires a <code>bound-change</code> event with the field name and new value</li>
          <li>The parent catches it, updates <code>model[field] = newValue</code> → <strong>UI → model</strong></li>
          <li>The JSON preview and greeting re-render from the model, proving it's in sync</li>
          <li>When "Reset" or "Randomize" is clicked, the parent updates the model and sets <code>.value</code> on each input → <strong>model → UI</strong> again</li>
        </ol>
        <p>This is exactly what Angular's <code>[(ngModel)]</code> and React's controlled inputs do — we just wire it ourselves in ~10 lines.</p>
      </details>
    </section>
  `

  const inputs = app.querySelectorAll('bound-input')
  const jsonPre = document.getElementById('model-json')
  const greeting = document.getElementById('greeting')

  function syncModelToUI() {
    inputs.forEach(input => {
      const field = input.getAttribute('field-name')
      input.value = model[field]
    })
    renderPreview()
  }

  function renderPreview() {
    jsonPre.textContent = JSON.stringify(model, null, 2)
    greeting.innerHTML = `Hello, <strong>${model.firstName} ${model.lastName}</strong>! We'll reach you at <strong>${model.email}</strong>.`
  }

  app.addEventListener('bound-change', (e) => {
    model[e.detail.field] = e.detail.value
    renderPreview()
  })

  document.getElementById('reset-btn').addEventListener('click', () => {
    Object.assign(model, { firstName: 'Alice', lastName: 'Johnson', email: 'alice@example.com' })
    syncModelToUI()
  })

  document.getElementById('random-btn').addEventListener('click', () => {
    const names = ['Bob', 'Carol', 'Dan', 'Eve', 'Frank', 'Grace']
    const lastNames = ['Smith', 'Williams', 'Brown', 'Martinez', 'Lee', 'Patel']
    const pick = arr => arr[Math.floor(Math.random() * arr.length)]
    const first = pick(names)
    const last = pick(lastNames)
    Object.assign(model, {
      firstName: first,
      lastName: last,
      email: `${first.toLowerCase()}@example.com`
    })
    syncModelToUI()
  })

  syncModelToUI()
}
