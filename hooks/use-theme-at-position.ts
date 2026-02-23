"use client";

import { useEffect, useLayoutEffect, useState, useCallback, useRef } from "react";

function getThemeAtPoint(x: number, y: number, skipElement?: Element | null): string | null {
  const elements = document.elementsFromPoint(x, y);

  for (const element of elements) {
    // Skip the element we're detecting for (e.g., the cookie banner itself)
    if (skipElement && element === skipElement) continue;

    let current: Element | null = element;
    while (current) {
      // Skip if we've reached the element we're detecting for
      if (skipElement && current === skipElement) break;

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

export function useThemeAtPosition(defaultTheme: string = "daylight") {
  const [theme, setTheme] = useState<string>(defaultTheme);
  const [element, setElement] = useState<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastThemeRef = useRef<string | null>(defaultTheme);

  const ref = useCallback((node: HTMLElement | null) => {
    setElement(node);
  }, []);

  const detectTheme = useCallback(() => {
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const detectedTheme = getThemeAtPoint(centerX, centerY, element);

    // Only update if theme changed (prevents flicker)
    if (detectedTheme && detectedTheme !== lastThemeRef.current) {
      lastThemeRef.current = detectedTheme;
      setTheme(detectedTheme);
    }
  }, [element]);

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
    if (element) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      detectTheme();
    }
  }, [element, detectTheme]);

  useEffect(() => {
    if (!element) return;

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
  }, [element, detectTheme, scheduleDetection]);

  return { ref, theme };
}
