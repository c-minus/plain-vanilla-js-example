import '../components/color-control.js'
import '../components/color-display.js'

/**
 * Parent ↔ Child communication page — no store involved.
 *
 * Demonstrates BOTH directions:
 *  Child → Parent: color-control fires events, parent catches and reacts (updates its own UI)
 *  Parent → Child: parent pushes color to color-display via method call and attributes
 */
export function renderDirectComms() {
  const app = document.getElementById('app')

  app.innerHTML = `
    <section class="fade-in">
      <h1>Parent ↔ Child Communication</h1>
      <p>No store. The parent page and its child components talk directly — events up, properties down.</p>

      <article>
        <header><strong>① Child → Parent</strong> <small>— child fires event, parent catches it and reacts</small></header>
        <p>Drag the sliders. The <code>&lt;color-control&gt;</code> child fires a <code>color-change</code> event.
           The parent catches it and updates <strong>its own UI</strong> below (the log and the header background).</p>
        <color-control id="ctrl"></color-control>
        <div id="parent-reaction" style="margin-top:1rem; padding:1rem; border-radius:8px; border:1px solid #ddd; transition: background-color 0.1s">
          <strong>Parent's own state</strong> (updated by child events):<br>
          <span id="parent-color-text" style="font-family:monospace">Waiting for child event…</span>
        </div>
        <pre id="event-log" style="max-height:120px; overflow:auto; font-size:0.8rem; margin-top:0.5rem"></pre>
      </article>

      <hr>

      <article>
        <header><strong>② Parent → Child</strong> <small>— parent pushes data down to child components</small></header>
        <p>Click a preset. The parent updates its model then pushes the color <strong>down</strong> to the children — one via a method call, one via attributes.</p>
        <div class="counter-controls" style="margin-bottom:1rem">
          <button class="preset" data-r="231" data-g="76" data-b="60">Red</button>
          <button class="preset secondary" data-r="46" data-g="204" data-b="113">Green</button>
          <button class="preset contrast" data-r="52" data-g="152" data-b="219">Blue</button>
          <button class="preset" data-r="155" data-g="89" data-b="182" style="background:#9b59b6;border-color:#9b59b6">Purple</button>
          <button class="preset" data-r="243" data-g="156" data-b="18" style="background:#f39c12;border-color:#f39c12">Orange</button>
        </div>
        <div class="grid">
          <article>
            <header><small>Via <code>.setColor(r,g,b)</code> method</small></header>
            <color-display id="display-method"></color-display>
          </article>
          <article>
            <header><small>Via <code>setAttribute('r', val)</code></small></header>
            <color-display id="display-attrs" r="100" g="149" b="237"></color-display>
          </article>
        </div>
      </article>

      <hr>

      <article>
        <header><strong>③ Both directions at once</strong></header>
        <p>The sliders (child→parent events) <em>also</em> update the displays (parent→child props).
           The parent is the middleman wiring it all together.</p>
      </article>

      <hr>
      <details>
        <summary>How it works</summary>
        <table>
          <thead><tr><th>Direction</th><th>Mechanism</th><th>Where</th></tr></thead>
          <tbody>
            <tr><td><strong>Child → Parent</strong></td><td><code>dispatchEvent(new CustomEvent(...))</code></td><td>color-control fires, parent listens</td></tr>
            <tr><td><strong>Parent → Child</strong></td><td><code>element.setColor(r,g,b)</code></td><td>parent calls method on color-display</td></tr>
            <tr><td><strong>Parent → Child</strong></td><td><code>element.setAttribute('r', val)</code></td><td>parent sets attr, child reacts via <code>attributeChangedCallback</code></td></tr>
          </tbody>
        </table>
        <p>This is the <strong>"events up, properties down"</strong> pattern — the same idea as React props + callbacks, but built into the browser.</p>
      </details>
    </section>
  `

  const ctrl = document.getElementById('ctrl')
  const displayMethod = document.getElementById('display-method')
  const displayAttrs = document.getElementById('display-attrs')
  const parentReaction = document.getElementById('parent-reaction')
  const parentColorText = document.getElementById('parent-color-text')
  const eventLog = document.getElementById('event-log')

  // ① Child → Parent: parent listens to child's custom event and updates its own UI
  ctrl.addEventListener('color-change', (e) => {
    const { r, g, b } = e.detail
    const hex = '#' + [r, g, b].map(c => c.toString(16).padStart(2, '0')).join('')
    const textColor = (r * 0.299 + g * 0.587 + b * 0.114) > 150 ? '#000' : '#fff'

    parentReaction.style.backgroundColor = `rgb(${r},${g},${b})`
    parentReaction.style.color = textColor
    parentColorText.textContent = `${hex} — rgb(${r}, ${g}, ${b})`

    const time = new Date().toLocaleTimeString()
    eventLog.textContent += `[${time}] Child fired color-change → Parent received ${hex}\n`
    eventLog.scrollTop = eventLog.scrollHeight

    // ③ Parent also forwards to children (both directions at once)
    displayMethod.setColor(r, g, b)
    displayAttrs.setAttribute('r', r)
    displayAttrs.setAttribute('g', g)
    displayAttrs.setAttribute('b', b)
  })

  // ② Parent → Child: parent pushes preset colors down to children
  app.querySelectorAll('.preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const r = +btn.dataset.r
      const g = +btn.dataset.g
      const b = +btn.dataset.b

      displayMethod.setColor(r, g, b)

      displayAttrs.setAttribute('r', r)
      displayAttrs.setAttribute('g', g)
      displayAttrs.setAttribute('b', b)

      const hex = '#' + [r, g, b].map(c => c.toString(16).padStart(2, '0')).join('')
      const textColor = (r * 0.299 + g * 0.587 + b * 0.114) > 150 ? '#000' : '#fff'
      parentReaction.style.backgroundColor = `rgb(${r},${g},${b})`
      parentReaction.style.color = textColor
      parentColorText.textContent = `${hex} — rgb(${r}, ${g}, ${b}) (set by parent)`
    })
  })
}
