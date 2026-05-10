/**
 * <color-control> Web Component
 * Three sliders for R, G, B. Fires a `color-change` custom event on every input.
 * Communication: child → parent via DOM events (no store).
 */
class ColorControl extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        label { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; font-size: 0.9rem; }
        span.label { width: 1rem; font-weight: bold; }
        input[type="range"] { flex: 1; }
        span.val { width: 2rem; text-align: right; font-variant-numeric: tabular-nums; }
      </style>
      <label><span class="label" style="color:#c00">R</span><input type="range" min="0" max="255" value="100" data-channel="r"><span class="val">100</span></label>
      <label><span class="label" style="color:#0a0">G</span><input type="range" min="0" max="255" value="149" data-channel="g"><span class="val">149</span></label>
      <label><span class="label" style="color:#22e">B</span><input type="range" min="0" max="255" value="237" data-channel="b"><span class="val">237</span></label>
    `

    this.shadowRoot.addEventListener('input', (e) => {
      const slider = e.target
      slider.nextElementSibling.textContent = slider.value

      const r = this.shadowRoot.querySelector('[data-channel="r"]').value
      const g = this.shadowRoot.querySelector('[data-channel="g"]').value
      const b = this.shadowRoot.querySelector('[data-channel="b"]').value

      this.dispatchEvent(new CustomEvent('color-change', {
        bubbles: true,
        composed: true,
        detail: { r: +r, g: +g, b: +b }
      }))
    })

    this.dispatchEvent(new CustomEvent('color-change', {
      bubbles: true,
      composed: true,
      detail: { r: 100, g: 149, b: 237 }
    }))
  }
}

customElements.define('color-control', ColorControl)
