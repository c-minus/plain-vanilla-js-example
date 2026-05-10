/**
 * Minimal shared state store with pub/sub.
 *
 * Usage:
 *   store.set('counter', 5)        — updates value, notifies subscribers
 *   store.get('counter')            — reads current value
 *   store.on('counter', fn)         — subscribes to changes, returns unsubscribe fn
 */

const state = {}
const listeners = {}

export const store = {
  get(key) {
    return state[key]
  },

  set(key, value) {
    const prev = state[key]
    state[key] = value
    if (listeners[key]) {
      listeners[key].forEach(fn => fn(value, prev))
    }
  },

  on(key, fn) {
    if (!listeners[key]) listeners[key] = []
    listeners[key].push(fn)
    return () => {
      listeners[key] = listeners[key].filter(f => f !== fn)
    }
  }
}
