import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectTheme, toggleTheme } from "./store/themeSlice";

function ThemeToggle() {
  const theme = useSelector(selectTheme);
  const dispatch = useDispatch();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      className="switch"
      onClick={() => dispatch(toggleTheme())}
    >
      <span className="switch-thumb" aria-hidden="true">
        {isDark ? "\u263E" : "\u2600"}
      </span>
    </button>
  );
}

export default function App() {
  const theme = useSelector(selectTheme);

  // Keep the <html data-theme> attribute in sync with the Redux state.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <main className="page">
      <header className="top">
        <h1>Dark mode, with one small slice</h1>
        <ThemeToggle />
      </header>

      <p className="lead">
        Flip the switch. Your choice is saved in the browser, so the page opens
        the same way next time. On your first visit it follows your system
        setting.
      </p>

      <section className="panel" aria-live="polite">
        <p className="panel-title">Current Redux state</p>
        <pre>
          <code>{`{ theme: { mode: "${theme}" } }`}</code>
        </pre>
      </section>

      <p className="note">
        Built with React, Vite and Redux Toolkit. The theme lives in one slice
        and the colors come from CSS variables.
      </p>
    </main>
  );
}
