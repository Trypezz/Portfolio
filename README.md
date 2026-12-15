# trypezz.dev

Personal portfolio for Trypezz. Vue 3, Vite, a fake terminal, and too much CSS.

## Run it

```sh
npm install
npm run dev
```

Production build:

```sh
npm run build
npm run preview
```

## Edit content

Everything visitors read lives in `src/data/content.js`: profile copy, sections, projects, stack shifts, and links. Project cards and modals read from that file, so adding a project there is usually enough.

Visual tokens and shared classes live in `src/assets/main.css`.

## Details

- The boot intro shows once per browser session. Add `?skipboot` to the URL to skip it.
- Themes are stored in `localStorage`. Dark is the default.
- GitHub star counts come from the public API, with the numbers in `content.js` as fallbacks.
- The terminal is fake. It runs local commands and opens real links.
- `Ctrl K` or `Cmd K` opens the command menu.

No cookies, no analytics, no backend.
