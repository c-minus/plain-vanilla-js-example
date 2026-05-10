# Plain Vanilla JS Example

A fully functional SPA built with **zero frameworks** — just HTML, CSS (Pico), and vanilla JavaScript with ES modules.

## What's Inside

| Concept | Where | How |
|---|---|---|
| SPA Router | `js/router.js` | History API, ~40 lines, supports path params |
| Shared State | `js/store.js` | Pub/sub store, ~25 lines |
| Fetch / API | `js/api.js` + `api/users.json` | Real `fetch()` calls to local JSON |
| Parent → Child | `js/pages/users.js` | Data passed as function arguments |
| Child → Parent | `js/pages/users.js` | Callback functions passed down |
| Child → Parent (events) | `js/pages/counter.js` | Custom DOM events with `dispatchEvent` |
| Cross-component state | `js/pages/home.js` + `counter.js` | Both read/write the same store key |
| CSS framework | `index.html` | Pico CSS via CDN — one `<link>` tag |

## Run It

Any static file server works. For example:

```bash
# Python
python3 -m http.server 8080

# Node (npx, no install)
npx serve .

# VS Code / Cursor
# Just use the Live Server extension
```

Then open http://localhost:8080.

## File Structure

```
├── index.html          — App shell, nav, Pico CSS
├── css/app.css         — Minimal custom styles
├── api/users.json      — Mock API data
└── js/
    ├── app.js          — Entry point, route definitions
    ├── router.js       — SPA router (History API)
    ├── store.js        — Shared state with pub/sub
    ├── api.js          — Fetch wrapper
    └── pages/
        ├── home.js     — Home page (reads shared state)
        ├── users.js    — User list (fetch + parent↔child comms)
        ├── user-detail.js — Single user view (route params)
        └── counter.js  — Counter (shared state + custom events)
```

## No Build Step

There is no build step. No bundler, no transpiler, no `node_modules`. Open `index.html` and it works. ES modules handle imports natively in the browser.
