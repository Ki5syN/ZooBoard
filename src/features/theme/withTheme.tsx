import { THEME } from "@/shared/constants";
import type { Theme, ThemeToggleProps } from "@/shared/types";
import { useEffect, useState, type ComponentType } from "react";

export function withTheme(Component: ComponentType<ThemeToggleProps>) {
  return function Wrapper() {
    const [thema, setThema] = useState<Theme>(THEME[0]);

    useEffect(() => {
      document.documentElement.dataset.theme = thema;
    }, [thema]);

    const handleToggle = () => {
      const nextTheme = THEME[(THEME.indexOf(thema) + 1) % THEME.length];
      setThema(nextTheme);
    };

    return <Component theme={thema} onToggle={handleToggle} />;
  };
}

export default withTheme;
