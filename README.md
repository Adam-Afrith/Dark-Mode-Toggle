# Dark Mode Toggle (React + Vite + Redux Toolkit)

A small React app with a dark/light theme switch. The theme lives in a Redux Toolkit slice, is saved in the browser, and is applied through CSS variables.

## Features

- Light and dark themes with a smooth color transition
- First visit follows the system setting (`prefers-color-scheme`)
- Your choice is saved in `localStorage` and restored on the next visit
- No flash of the wrong theme on page load
- Accessible switch (`role="switch"`, keyboard focus, labelled)
- Respects the "reduce motion" system setting

## Tech stack

- [React](https://react.dev/) 18
- [Vite](https://vitejs.dev/) 5
- [Redux Toolkit](https://redux-toolkit.js.org/) and React Redux
- Plain CSS with custom properties (variables)

## Getting started

You need Node.js 18 or newer.

```bash
git clone https://github.com/Adam-Afrith/dark-mode-toggle.git
cd dark-mode-toggle
npm install
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

### Other scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Starts the development server        |
| `npm run build`   | Creates a production build in `dist` |
| `npm run preview` | Serves the production build locally  |

## How it works

1. **Slice** (`src/store/themeSlice.js`): holds `mode` (`"light"` or `"dark"`) and a `toggleTheme` reducer. The initial value is the saved choice, or the system setting if nothing is saved.
2. **Store** (`src/store/store.js`): configures the store and saves the theme to `localStorage` every time it changes.
3. **Applying the theme** (`src/App.jsx`): an effect sets `data-theme` on the `<html>` element whenever the theme changes.
4. **Styling** (`src/index.css`): colors are CSS variables. The `:root[data-theme="dark"]` block overrides them, so components never need theme-specific code.
5. **No flash on load** (`index.html`): a tiny inline script reads the saved theme and sets `data-theme` before React renders.

## Project structure

```
dark-mode-toggle/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── store/
        ├── store.js
        └── themeSlice.js
```

## Possible improvements

- Add a "system" option next to light and dark
- Add tests with Vitest and React Testing Library
- Deploy a live demo (for example on Vercel or Netlify) and link it here

## Author

Mohamed Afrid - [GitHub](https://github.com/Adam-Afrith)
