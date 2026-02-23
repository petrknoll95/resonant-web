"use client";

import { useEffect, useLayoutEffect, useState, useCallback, useRef } from "react";

const NAV_HEIGHT = 72;
const DETECTION_Y = NAV_HEIGHT + 1; // Just below nav bottom
const DETECTION_X = 100; // Avoid edge cases at viewport edges

function getThemeAtPoint(x: number, y: number): string | null {
  const elements = document.elementsFromPoint(x, y);

  for (const element of elements) {
    let current: Element | null = element;
    while (current) {
      // Skip the nav itself
      if (current.tagName === "NAV") break;

      for (const className of current.classList) {
        if (className.startsWith("theme-")) {
          return className.replace("theme-", "");
        }
      }
      current = current.parentElement;
    }
  }

  return null;
}

export function useActiveTheme(defaultTheme: string = "daylight"): string {
  const [activeTheme, setActiveTheme] = useState<string>(defaultTheme);
  const rafRef = useRef<number | null>(null);
  const lastThemeRef = useRef<string | null>(defaultTheme);

  const detectTheme = useCallback(() => {
    const x = Math.min(DETECTION_X, window.innerWidth / 2);
    const theme = getThemeAtPoint(x, DETECTION_Y);

    // Only update if theme changed (prevents flicker)
    if (theme && theme !== lastThemeRef.current) {
      lastThemeRef.current = theme;
      setActiveTheme(theme);
    }
  }, []);

  const scheduleDetection = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      detectTheme();
      rafRef.current = null;
    });
  }, [detectTheme]);

  // Initial detection - useLayoutEffect runs before paint to avoid flash
  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    detectTheme();
  }, [detectTheme]);

  useEffect(() => {
    // Retry after potential layout shifts (fonts, images)
    const retryTimeout = setTimeout(detectTheme, 100);

    window.addEventListener("scroll", scheduleDetection, { passive: true });
    window.addEventListener("resize", scheduleDetection, { passive: true });

    return () => {
      clearTimeout(retryTimeout);
      window.removeEventListener("scroll", scheduleDetection);
      window.removeEventListener("resize", scheduleDetection);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [detectTheme, scheduleDetection]);

  return activeTheme;
}
