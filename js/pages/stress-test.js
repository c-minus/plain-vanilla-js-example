/**
 * Stress Test page.
 * Side-by-side comparison: naive innerHTML rebuild vs targeted DOM updates.
 * Shows measurable render times so the performance difference is tangible.
 */

let items = []
let nextId = 0
let filterDone = false

function generateItems(count) {
  const batch = []
  for (let i = 0; i < count; i++) {
    batch.push({ id: nextId++, text: `Task #${nextId}`, done: false })
  }
  return batch
}

function time(fn) {
  const t0 = performance.now()
  fn()
  return (performance.now() - t0).toFixed(2)
}

// --- Naive approach: full innerHTML rebuild every time ---

function naiveRenderAll(container) {
  const visible = filterDone ? items.filter(i => i.done) : items
  container.innerHTML = visible.map(item => `
    <li class="${item.done ? 'done' : ''}" data-id="${item.id}">
      <input type="checkbox" ${item.done ? 'checked' : ''}>
      <span>${item.text}</span>
    </li>
  `).join('')

  container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const id = +cb.closest('li').dataset.id
      const item = items.find(i => i.id === id)
      if (item) item.done = !item.done
      const ms = time(() => naiveRenderAll(container))
      document.getElementById('naive-time').textContent = ms
    })
  })
}

// --- Smart approach: targeted DOM operations ---

const smartNodeMap = new Map()

function smartRenderAll(container) {
  container.innerHTML = ''
  smartNodeMap.clear()
  const visible = filterDone ? items.filter(i => i.done) : items
  const frag = document.createDocumentFragment()
  visible.forEach(item => {
    const li = createSmartLi(item, container)
    frag.appendChild(li)
  })
  container.appendChild(frag)
}

function smartAppend(container, newItems) {
  const frag = document.createDocumentFragment()
  newItems.forEach(item => {
    const li = createSmartLi(item, container)
    frag.appendChild(li)
  })
  container.appendChild(frag)
}

function createSmartLi(item, container) {
  const li = document.createElement('li')
  li.dataset.id = item.id
  if (item.done) li.classList.add('done')

  const cb = document.createElement('input')
  cb.type = 'checkbox'
  cb.checked = item.done

  const span = document.createElement('span')
  span.textContent = item.text

  cb.addEventListener('change', () => {
    item.done = !item.done
    const t0 = performance.now()
    li.classList.toggle('done', item.done)
    cb.checked = item.done
    const ms = (performance.now() - t0).toFixed(2)
    document.getElementById('smart-time').textContent = ms
  })

  li.append(cb, span)
  smartNodeMap.set(item.id, li)
  return li
}

function smartToggleFilter(container) {
  if (filterDone) {
    items.forEach(item => {
      const li = smartNodeMap.get(item.id)
      if (li) li.style.display = item.done ? '' : 'none'
    })
  } else {
    items.forEach(item => {
      const li = smartNodeMap.get(item.id)
      if (li) li.style.display = ''
    })
  }
}

// --- Page render ---

export function renderStressTest() {
  items = []
  nextId = 0
  filterDone = false
  smartNodeMap.clear()

  const app = document.getElementById('app')

  app.innerHTML = `
    <section class="fade-in">
      <h1>Stress Test</h1>
      <p>Feel the difference between rebuilding the entire DOM vs. updating only what changed.
         Watch the <strong>render time</strong> after each operation.</p>

      <div class="counter-controls" style="margin-bottom:1rem">
        <button id="gen-btn">Generate 1,000</button>
        <button id="add-btn" class="secondary">Add 100 more</button>
        <button id="toggle-btn" class="contrast">Toggle random item</button>
        <button id="filter-btn" class="secondary outline">Filter: show all</button>
      </div>

      <p id="item-count" style="font-size:0.85rem;color:#666">0 items</p>

      <div class="grid">
        <article>
          <header>
            <strong>Naive</strong> <small>— full innerHTML rebuild</small><br>
            <span style="font-family:monospace">Last render: <strong id="naive-time">—</strong> ms</span>
          </header>
          <ul id="naive-list" class="stress-list"></ul>
        </article>
        <article>
          <header>
            <strong>Smart</strong> <small>— targeted DOM updates</small><br>
            <span style="font-family:monospace">Last render: <strong id="smart-time">—</strong> ms</span>
          </header>
          <ul id="smart-list" class="stress-list"></ul>
        </article>
      </div>

      <hr>
      <details>
        <summary>Why this matters</summary>
        <ul>
          <li><strong>Naive</strong>: destroys all DOM nodes, recreates them, re-attaches event listeners. Cost grows linearly with list size.</li>
          <li><strong>Smart</strong>: finds the one node that changed, flips a class or style. Cost is constant regardless of list size.</li>
          <li>This is exactly what React's virtual DOM and Angular's change detection automate — <strong>diffing</strong>. In vanilla, you do it yourself.</li>
          <li>For small lists (10–50 items), the difference is invisible. At 1,000+ you can feel it. At 10,000+ the naive approach freezes the page.</li>
        </ul>
      </details>
    </section>
  `

  const naiveList = document.getElementById('naive-list')
  const smartList = document.getElementById('smart-list')
  const naiveTime = document.getElementById('naive-time')
  const smartTime = document.getElementById('smart-time')
  const itemCount = document.getElementById('item-count')
  const filterBtn = document.getElementById('filter-btn')

  function fullRender() {
    const ms1 = time(() => naiveRenderAll(naiveList))
    const ms2 = time(() => smartRenderAll(smartList))
    naiveTime.textContent = ms1
    smartTime.textContent = ms2
    itemCount.textContent = `${items.length} items`
  }

  document.getElementById('gen-btn').addEventListener('click', () => {
    items = generateItems(1000)
    filterDone = false
    filterBtn.textContent = 'Filter: show all'
    fullRender()
  })

  document.getElementById('add-btn').addEventListener('click', () => {
    const newItems = generateItems(100)
    items.push(...newItems)
    itemCount.textContent = `${items.length} items`

    const ms1 = time(() => naiveRenderAll(naiveList))
    naiveTime.textContent = ms1

    const ms2 = time(() => smartAppend(smartList, newItems))
    smartTime.textContent = ms2
  })

  document.getElementById('toggle-btn').addEventListener('click', () => {
    if (items.length === 0) return
    const idx = Math.floor(Math.random() * items.length)
    items[idx].done = !items[idx].done

    const ms1 = time(() => naiveRenderAll(naiveList))
    naiveTime.textContent = ms1

    const t0 = performance.now()
    const li = smartNodeMap.get(items[idx].id)
    if (li) {
      li.classList.toggle('done', items[idx].done)
      li.querySelector('input').checked = items[idx].done
    }
    smartTime.textContent = (performance.now() - t0).toFixed(2)
  })

  filterBtn.addEventListener('click', () => {
    filterDone = !filterDone
    filterBtn.textContent = filterDone ? 'Filter: done only' : 'Filter: show all'

    const ms1 = time(() => naiveRenderAll(naiveList))
    naiveTime.textContent = ms1

    const ms2 = time(() => smartToggleFilter(smartList))
    smartTime.textContent = ms2
  })
}
