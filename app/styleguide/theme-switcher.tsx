"use client";

import { useEffect, useRef } from "react";
import { Pane } from "tweakpane";

const THEMES = ["terracotta", "daylight"] as const;
type Theme = (typeof THEMES)[number];

interface ThemeSwitcherProps {
  onThemeChange: (theme: Theme) => void;
  initialTheme?: Theme;
}

export function ThemeSwitcher({
  onThemeChange,
  initialTheme = "terracotta",
}: ThemeSwitcherProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<Pane | null>(null);

  useEffect(() => {
    if (!containerRef.current || paneRef.current) return;

    const params = { theme: initialTheme };

    const pane = new Pane({
      container: containerRef.current,
      title: "Theme",
    });

    pane.addBinding(params, "theme", {
      options: THEMES.reduce(
        (acc, theme) => {
          acc[theme.charAt(0).toUpperCase() + theme.slice(1)] = theme;
          return acc;
        },
        {} as Record<string, Theme>
      ),
    }).on("change", (ev) => {
      onThemeChange(ev.value);
    });

    paneRef.current = pane;

    return () => {
      pane.dispose();
      paneRef.current = null;
    };
  }, [initialTheme, onThemeChange]);

  return <div ref={containerRef} className="fixed top-4 right-4 z-50" />;
}
