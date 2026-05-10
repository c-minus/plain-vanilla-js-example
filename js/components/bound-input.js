/**
 * <bound-input> Web Component — two-way data binding.
 *
 * Binding contract:
 *  - Set .value from outside → input field updates (model → UI)
 *  - User types            → fires 'bound-change' event (UI → model)
 *  - Parent updates model  → sets .value again → input reflects it
 *
 * This is the vanilla equivalent of Angular's [(ngModel)] or React's
 * controlled input (value + onChange).
 */
class BoundInput extends HTMLElement {
  static get observedAttributes() {
    return ['value', 'label', 'field-name']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._value = ''
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin-bottom: 0.75rem; }
        label { display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem; }
        input {
          width: 100%;
          padding: 0.5rem 0.75rem;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 1rem;
          box-sizing: border-box;
        }
        input:focus { outline: 2px solid #1095c1; border-color: #1095c1; }
      </style>
      <label>${this.getAttribute('label') || ''}</label>
      <input type="text" value="${this._value}">
    `

    this.shadowRoot.querySelector('input').addEventListener('input', (e) => {
      this._value = e.target.value

      this.dispatchEvent(new CustomEvent('bound-change', {
        bubbles: true,
        composed: true,
        detail: { field: this.getAttribute('field-name'), value: this._value }
      }))
    })
  }

  /** Property setter — this is what the parent calls to push model → UI */
  get value() {
    return this._value
  }

  set value(val) {
    this._value = val
    const input = this.shadowRoot?.querySelector('input')
    if (input && input.value !== val) {
      input.value = val
    }
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (name === 'value') this.value = newVal
    if (name === 'label') {
      const label = this.shadowRoot?.querySelector('label')
      if (label) label.textContent = newVal
    }
  }
}

customElements.define('bound-input', BoundInput)
