/**
 * <color-display> Web Component
 * Shows a color swatch and hex value.
 *
 * Communication patterns (all without store):
 *  1. Observed attributes  — set r/g/b attributes in HTML, triggers attributeChangedCallback
 *  2. Public method        — parent calls .setColor(r, g, b) directly
 */
class ColorDisplay extends HTMLElement {
  static get observedAttributes() {
    return ['r', 'g', 'b']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._r = 0
    this._g = 0
    this._b = 0
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .swatch {
          width: 100%;
          height: 120px;
          border-radius: 8px;
          border: 1px solid #ddd;
          transition: background-color 0.1s ease;
        }
        .info {
          margin-top: 0.75rem;
          font-family: monospace;
          font-size: 1rem;
        }
        .info span { font-weight: bold; }
      </style>
      <div class="swatch"></div>
      <div class="info">
        <div>HEX: <span class="hex">#000000</span></div>
        <div>RGB: <span class="rgb">rgb(0, 0, 0)</span></div>
      </div>
    `
    this._render()
  }

  /** Pattern 1: observed attributes — react to attribute changes from parent */
  attributeChangedCallback(name, oldVal, newVal) {
    if (name === 'r') this._r = +newVal
    if (name === 'g') this._g = +newVal
    if (name === 'b') this._b = +newVal
    this._render()
  }

  /** Pattern 2: public method — parent calls this directly via element reference */
  setColor(r, g, b) {
    this._r = r
    this._g = g
    this._b = b
    this._render()
  }

  _render() {
    if (!this.shadowRoot.querySelector('.swatch')) return
    const { _r: r, _g: g, _b: b } = this
    const hex = '#' + [r, g, b].map(c => c.toString(16).padStart(2, '0')).join('')

    this.shadowRoot.querySelector('.swatch').style.backgroundColor = `rgb(${r},${g},${b})`
    this.shadowRoot.querySelector('.hex').textContent = hex
    this.shadowRoot.querySelector('.rgb').textContent = `rgb(${r}, ${g}, ${b})`
  }
}

customElements.define('color-display', ColorDisplay)
