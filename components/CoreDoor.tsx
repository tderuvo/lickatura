'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

/*
  The fresco fig's core as a door that has to be coaxed open: press on the core
  and rub it up and down (finger or mouse drag), two full up-and-downs. Each
  stroke darkens the core a step; let go early and it resets. A tap or click
  does nothing.
  Unlocked, the whole fig gives a one-second shake, then Off The Menu opens.
  That shake is the one time a fig moves (see DESIGN.md); with reduced motion it's skipped.
  Keyboard and screen-reader activation (Enter) still opens it, so no one is locked out.
  Lives inside an <svg>: it renders an SVG <a>.
*/

const LEG_PX = 16; // how far, in screen pixels, each up or down stroke has to run
const LEGS = 4; // strokes to unlock: down-up-down-up (or up-down-up-down)
const SHAKE_MS = 1000;

export function CoreDoor({ href, label, core, children }: { href: string; label: string; core: string; children: ReactNode }) {
  const router = useRouter();
  const shade = useRef<SVGPathElement>(null);
  const door = useRef<HTMLAnchorElement>(null); // really an SVGAElement; React types <a> as HTML
  const rub = useRef<{ id: number; startY: number; extremeY: number; dir: 0 | 1 | -1; legs: number } | null>(null);
  const unlocked = useRef(false);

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

  // Shake the whole fig for a second, then go in.
  const unlock = () => {
    if (unlocked.current) return;
    unlocked.current = true;
    rub.current = null;
    setShade(0.55);
    router.prefetch(href);
    const fig = door.current?.closest('svg');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fig && !still) fig.classList.add('fig-shake');
    window.setTimeout(
      () => {
        router.push(href);
        // If the visitor comes back, the fig is locked again.
        window.setTimeout(() => {
          fig?.classList.remove('fig-shake');
          unlocked.current = false;
          setShade(null);
        }, 500);
      },
      still ? 150 : SHAKE_MS,
    );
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
        if (e.detail === 0) unlock();
      }}
      onDragStart={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        if (e.button !== 0 || unlocked.current) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        rub.current = { id: e.pointerId, startY: e.clientY, extremeY: e.clientY, dir: 0, legs: 0 };
        router.prefetch(href);
      }}
      onPointerMove={(e) => {
        const r = rub.current;
        if (!r || r.id !== e.pointerId || unlocked.current) return;
        const y = e.clientY;
        if (r.dir === 0) {
          // The first stroke, either way.
          if (Math.abs(y - r.startY) >= LEG_PX) {
            r.dir = y > r.startY ? 1 : -1;
            r.legs = 1;
            r.extremeY = y;
          }
        } else if ((y - r.extremeY) * r.dir > 0) {
          r.extremeY = y; // still going the same way: follow it to its furthest point
        } else if (Math.abs(y - r.extremeY) >= LEG_PX) {
          // Turned back far enough: that's another stroke.
          r.dir = r.dir === 1 ? -1 : 1;
          r.legs += 1;
          r.extremeY = y;
        }
        setShade(0.12 + 0.38 * (r.legs / LEGS));
        if (r.legs >= LEGS) unlock();
      }}
      onPointerUp={() => {
        rub.current = null;
        if (!unlocked.current) setShade(null);
      }}
      onPointerCancel={() => {
        rub.current = null;
        if (!unlocked.current) setShade(null);
      }}
    >
      {children}
      <path
        ref={shade}
        d={core}
        fill="currentColor"
        strokeWidth="1.8"
        className="[fill-opacity:0] transition-[fill-opacity] duration-150 group-hover:[fill-opacity:0.15] group-focus-visible:[fill-opacity:0.3]"
      />
    </a>
  );
}
