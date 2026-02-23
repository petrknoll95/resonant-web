"use client";

import { useEffect, useRef } from "react";

/**
 * Locks body scroll without causing layout shift.
 * Compensates for scrollbar width by adding padding-right.
 */
export function useLockScroll(locked: boolean) {
  const scrollbarWidthRef = useRef(0);

  useEffect(() => {
    if (!locked) return;

    // Calculate scrollbar width before hiding it
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    scrollbarWidthRef.current = scrollbarWidth;

    // Store original styles
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Apply scroll lock with compensation
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [locked]);
}
