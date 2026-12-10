'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

/*
  The fresco fig's core as a door that opens with a stroke, not a click:
  press on the core and run a finger (or drag the mouse) a little up or down.
  A tap or click does nothing. The core darkens as the stroke goes; nothing moves.
  Keyboard and screen-reader activation (Enter) still opens it, so no one is locked out.
  Lives inside an <svg>: it renders an SVG <a>.
*/

const STROKE_PX = 22; // how far, in screen pixels, the stroke has to run

export function CoreDoor({ href, label, core, children }: { href: string; label: string; core: string; children: ReactNode }) {
  const router = useRouter();
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const shade = useRef<SVGPathElement>(null);
  const opened = useRef(false);
  const door = useRef<HTMLAnchorElement>(null); // really an SVGAElement; React types <a> as HTML

  // Phones ignore touch-action on SVG shapes and would take the stroke as a page
  // scroll (cancelling it). Claim touches that start on the core; elsewhere the page scrolls as usual.
  useEffect(() => {
    const el = door.current;
    if (!el) return;
    const claim = (e: TouchEvent) => e.preventDefault();
    el.addEventListener('touchstart', claim, { passive: false });
    return () => el.removeEventListener('touchstart', claim);
  }, []);

  const setShade = (o: number | null) => {
    if (shade.current) shade.current.style.fillOpacity = o === null ? '' : String(o);
  };

  return (
    <a
      ref={door}
      href={href}
      aria-label={label}
      draggable={false}
      className="group cursor-ns-resize touch-none outline-none select-none [-webkit-user-drag:none] [-webkit-touch-callout:none]"
      onClick={(e) => {
        // Pointer clicks and taps don't open it; keyboard / assistive activation (detail 0) does.
        e.preventDefault();
        if (e.detail === 0) router.push(href);
      }}
      onDragStart={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
        opened.current = false;
        router.prefetch(href);
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s || s.id !== e.pointerId || opened.current) return;
        const dy = Math.abs(e.clientY - s.y);
        const dx = Math.abs(e.clientX - s.x);
        setShade(0.15 + 0.35 * Math.min(1, dy / STROKE_PX));
        if (dy >= STROKE_PX && dy > dx) {
          opened.current = true;
          router.push(href);
        }
      }}
      onPointerUp={() => {
        start.current = null;
        if (!opened.current) setShade(null);
      }}
      onPointerCancel={() => {
        start.current = null;
        setShade(null);
      }}
    >
      {children}
      <path
        ref={shade}
        d={core}
        fill="currentColor"
        strokeWidth="1.8"
        className="[fill-opacity:0] group-hover:[fill-opacity:0.15] group-focus-visible:[fill-opacity:0.3]"
      />
    </a>
  );
}
