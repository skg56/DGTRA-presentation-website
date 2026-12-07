"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Stage from "@/components/Stage";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { audioSrc, segments } from "@/lib/content";
import { clearPosition, loadPosition, savePosition } from "@/lib/progress";
import { useKeyboard } from "@/lib/useKeyboard";

const STORAGE_KEY = "dgtra:walkthrough:segment";
const TOTAL = segments.length;

export default function WalkthroughPlayer() {
  // One <audio> element for the whole walkthrough: once a click has started it,
  // browsers (iOS Safari included) let it keep auto-advancing to later clips.
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);

  // The saved segment lives in localStorage, readable only after hydration.
  useEffect(() => {
    setIndex(loadPosition(STORAGE_KEY, TOTAL));
    setReady(true);
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  // Playback starts inside the click/key handler that calls this: browsers
  // block audio with sound unless it comes straight from a user gesture.
  const goTo = useCallback((target: number) => {
    if (target < 0 || target >= TOTAL) return;
    setIndex(target);
    setStarted(true);
    setFinished(false);
    savePosition(STORAGE_KEY, target);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = audioSrc(segments[target]);
    audio.play().catch(() => {
      // Blocked or interrupted by a quicker click; the Play button still works.
    });
  }, []);

  const start = () => goTo(finished ? 0 : index);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!started || finished) start();
    else if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  const handleEnded = () => {
    if (index >= TOTAL - 1) {
      setFinished(true);
      clearPosition(STORAGE_KEY);
      return;
    }
    goTo(index + 1);
  };

  useKeyboard((e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") goTo(index + 1);
    else if (e.key === "ArrowLeft" || e.key === "PageUp") goTo(index - 1);
    else if (e.key === " " || e.key === "k") togglePlay();
    else return;
    e.preventDefault();
  });

  const segment = segments[index];
  const showOverlay = ready && (!started || finished);
  const overlayLabel = finished
    ? "Watch again"
    : index > 0
      ? `Resume from part ${index + 1} of ${TOTAL}`
      : "Click to start the walkthrough";

  const overlay = showOverlay ? (
    <div className="play-overlay" onClick={start}>
      <button type="button" className="play-button" aria-label={overlayLabel}>
        <PlayIcon />
      </button>
      <p className="play-label">{overlayLabel}</p>
      {!finished && index > 0 && (
        <button
          type="button"
          className="link-button"
          onClick={(e) => {
            e.stopPropagation();
            goTo(0);
          }}
        >
          Start from the beginning
        </button>
      )}
    </div>
  ) : null;

  const nextFrames = [segments[index + 1]?.frameIndex, segments[index - 1]?.frameIndex].filter(
    (f): f is number => f !== undefined,
  );

  return (
    <Stage
      mode="walkthrough"
      slideIndex={ready ? segment.frameIndex : null}
      upcoming={ready ? nextFrames : []}
      caption={ready ? segment.text : ""}
      position={index}
      total={TOTAL}
      onPrev={() => goTo(index - 1)}
      onNext={() => goTo(index + 1)}
      overlay={overlay}
      controls={
        <button
          type="button"
          className="btn btn-icon"
          onClick={togglePlay}
          aria-label={playing ? "Pause narration" : "Play narration"}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
      }
    >
      <audio
        ref={audioRef}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={handleEnded}
      />
    </Stage>
  );
}
