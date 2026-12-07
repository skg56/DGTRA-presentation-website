"use client";

import { useEffect, useEffectEvent } from "react";

/**
 * Page-wide keyboard shortcuts. Ignores keys typed into form fields, browser
 * shortcuts with modifiers, and Space/Enter on a focused button or link (so
 * those still activate the control the visitor is on).
 */
export function useKeyboard(handler: (event: KeyboardEvent) => void) {
  const onKey = useEffectEvent(handler);

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if ((event.key === " " || event.key === "Enter") && target?.closest("button, a")) return;
      onKey(event);
    };
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);
}
