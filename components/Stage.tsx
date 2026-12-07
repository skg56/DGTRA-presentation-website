"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { slideSrc } from "@/lib/content";

const SLIDE_SIZES = "(max-width: 1920px) 100vw, 1920px";
const SLIDE_QUALITY = 85; // slides are mostly text; 85 keeps small type crisp
const SWIPE_MIN_PX = 50;

type Mode = "walkthrough" | "deck";

const MODES: { mode: Mode | "transcript"; href: string; label: string }[] = [
  { mode: "walkthrough", href: "/walkthrough", label: "Walkthrough" },
  { mode: "deck", href: "/deck", label: "Deck" },
  { mode: "transcript", href: "/transcript", label: "Transcript" },
];

type StageProps = {
  mode: Mode;
  /** Zero-based slide to show, or null until the saved position has been read. */
  slideIndex: number | null;
  /** Slides to fetch in the background so the next step shows instantly. */
  upcoming?: number[];
  caption?: string;
  /** Zero-based step within this player (segment or slide). */
  position: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  /** Layer drawn over the slide, such as the walkthrough's Play button. */
  overlay?: ReactNode;
  /** Extra controls placed between the counter and Next. */
  controls?: ReactNode;
  children?: ReactNode;
};

/** The full-screen frame shared by the narrated walkthrough and the click-through deck. */
export default function Stage({
  mode,
  slideIndex,
  upcoming = [],
  caption,
  position,
  total,
  onPrev,
  onNext,
  overlay,
  controls,
  children,
}: StageProps) {
  const touchStartX = useRef<number | null>(null);
  const percent = total > 1 ? Math.round((position / (total - 1)) * 100) : 100;

  return (
    <div className="stage">
      <header className="topbar">
        <Link href="/" className="brand">
          DGTRA<span> · Your One-Stop Digital BIM Partner</span>
        </Link>
        <nav className="modes" aria-label="View">
          {MODES.map((m) => (
            <Link key={m.mode} href={m.href} aria-current={m.mode === mode ? "page" : undefined}>
              {m.label}
            </Link>
          ))}
        </nav>
      </header>

      <main
        className="frame"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          touchStartX.current = null;
          const end = e.changedTouches[0]?.clientX;
          if (start === null || end === undefined || Math.abs(end - start) < SWIPE_MIN_PX) return;
          if (end < start) onNext();
          else onPrev();
        }}
      >
        <div className="frame-fit">
          <div className="slide-box">
            {slideIndex !== null && (
              <Image
                src={slideSrc(slideIndex)}
                alt={`Slide ${slideIndex + 1}`}
                fill
                sizes={SLIDE_SIZES}
                quality={SLIDE_QUALITY}
                loading="eager"
                fetchPriority="high"
              />
            )}
            {upcoming
              .filter((i) => i !== slideIndex)
              .map((i) => (
                <Image
                  key={i}
                  className="slide-preload"
                  src={slideSrc(i)}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes={SLIDE_SIZES}
                  quality={SLIDE_QUALITY}
                  loading="eager"
                />
              ))}
            {overlay}
          </div>
        </div>
      </main>

      {caption !== undefined && <p className="caption">{caption}</p>}

      <footer className="controls">
        <button type="button" className="btn" onClick={onPrev} disabled={position === 0} aria-label="Previous">
          ← Back
        </button>
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
        </div>
        <div className="counter">
          {position + 1} / {total}
        </div>
        {controls}
        <button type="button" className="btn" onClick={onNext} disabled={position >= total - 1} aria-label="Next">
          Next →
        </button>
      </footer>

      {children}
    </div>
  );
}
