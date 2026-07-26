import { useDarkMode } from "../hooks/useDarkMode";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggle } = useDarkMode();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 ${className}`}
    >
      <span className="text-base leading-none">{isDark ? "☀" : "🌙"}</span>
    </button>
  );
}
