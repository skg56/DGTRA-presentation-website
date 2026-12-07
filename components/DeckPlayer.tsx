"use client";

import { useCallback, useEffect, useState } from "react";
import Stage from "@/components/Stage";
import { SLIDE_COUNT } from "@/lib/content";
import { loadPosition, savePosition } from "@/lib/progress";
import { useKeyboard } from "@/lib/useKeyboard";

const STORAGE_KEY = "dgtra:deck:slide";

/** Reads ?slide=N (1-based) so a specific slide can be linked to. */
function slideFromUrl(): number | null {
  const n = Number(new URLSearchParams(window.location.search).get("slide"));
  return Number.isInteger(n) && n >= 1 && n <= SLIDE_COUNT ? n - 1 : null;
}

export default function DeckPlayer() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  // localStorage and the URL are only readable in the browser, so the
  // starting slide is chosen after hydration.
  useEffect(() => {
    setIndex(slideFromUrl() ?? loadPosition(STORAGE_KEY, SLIDE_COUNT));
    setReady(true);
  }, []);

  const goTo = useCallback((target: number) => {
    const next = Math.max(0, Math.min(SLIDE_COUNT - 1, target));
    setIndex(next);
    savePosition(STORAGE_KEY, next);
    window.history.replaceState(null, "", `?slide=${next + 1}`);
  }, []);

  useKeyboard((e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") goTo(index + 1);
    else if (e.key === "ArrowLeft" || e.key === "PageUp") goTo(index - 1);
    else if (e.key === "Home") goTo(0);
    else if (e.key === "End") goTo(SLIDE_COUNT - 1);
    else return;
    e.preventDefault();
  });

  return (
    <Stage
      mode="deck"
      slideIndex={ready ? index : null}
      upcoming={ready ? [index + 1, index - 1].filter((i) => i >= 0 && i < SLIDE_COUNT) : []}
      position={index}
      total={SLIDE_COUNT}
      onPrev={() => goTo(index - 1)}
      onNext={() => goTo(index + 1)}
    />
  );
}
