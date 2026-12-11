'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/*
  A scrolling lyrics window that roughly follows the song: as the track plays,
  it scrolls through the lyrics in proportion to how far through the song it is.
  It's an approximation (no timestamps), so it drifts in long solos.
  If the listener scrolls it by hand, it stops following for a few seconds.
  A new song (`trackKey`) jumps back to the top. Unstyled: each album dresses it.
*/

const HANDS_OFF_MS = 5000; // after a manual scroll, leave the reader alone this long
const READ_LINE = 0.35; // keep the "current" point about a third of the way down the window

export function ReadAlong({
  trackKey,
  progress,
  className,
  children,
}: {
  trackKey: string | number | null;
  progress: number;
  className?: string;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const handsOffUntil = useRef(0);
  const target = useRef(0);
  const frame = useRef(0);

  // New song: back to the top, follow again.
  useEffect(() => {
    handsOffUntil.current = 0;
    target.current = 0;
    if (box.current) box.current.scrollTop = 0;
  }, [trackKey]);

  // Ease toward the point in the lyrics that matches the song's progress.
  useEffect(() => {
    const el = box.current;
    if (!el || trackKey === null) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) return;
    target.current = Math.max(0, Math.min(max, progress * el.scrollHeight - READ_LINE * el.clientHeight));

    cancelAnimationFrame(frame.current);
    const step = () => {
      if (Date.now() < handsOffUntil.current) return;
      const diff = target.current - el.scrollTop;
      if (Math.abs(diff) < 0.5) return;
      el.scrollTop += diff * 0.08;
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [progress, trackKey]);

  const handsOff = () => {
    handsOffUntil.current = Date.now() + HANDS_OFF_MS;
  };

  return (
    <div
      ref={box}
      className={className}
      onWheel={handsOff}
      onTouchStart={handsOff}
      onTouchMove={handsOff}
      onKeyDown={handsOff}
      tabIndex={0}
      aria-live="off"
    >
      {children}
    </div>
  );
}
