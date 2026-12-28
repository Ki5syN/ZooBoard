import type { ThemeToggleProps } from "@/shared/types";
import "./ThemeToggle.css";

const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => {
  const isDark = theme === "dark";

  return (
    <div className="theme-toggle">
      <h3> Переключи тему </h3>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Переключить тему"
        className="theme-toggle__btn"
        onClick={() => onToggle()}
      >
        <span className="theme-toggle__thumb" />
      </button>
    </div>
  );
};

export default ThemeToggle;
