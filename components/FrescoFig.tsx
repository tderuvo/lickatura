import Link from 'next/link';

/*
  The fig, sketched on the wall: a halved fig in loose pen-and-ink, after the
  drawing on the wall in the Noche Cubana cover photo. No frame and no ground:
  it's drawn straight onto the page, so it lives on whatever the page is.
  All ink is currentColor (greys are opacity), so the wrapper's text colour
  sets the ink and the page background shows through.

  It takes a sleeve's place on the landing page and is a secret door: only
  the fig's core (the seed cavity) is a link. Everything else is just a drawing.
  Like the house mark, it never moves; only the core darkens on hover.
  Ids are fixed (prefix "fresco-"): render it once per page.
*/

// Shapes, in the house fig's coordinates (components/Fig.tsx).
const SKIN =
  'M100 52 C 90 52 86 61 84 70 C 80 92 28 108 26 156 C 24 200 60 224 100 224 C 140 224 176 200 174 156 C 172 108 120 92 116 70 C 114 61 110 52 100 52 Z';
// The outline as drawn: the skin running up into a short neck that leans left.
const OUTLINE =
  'M83 36 C 86 50 87 62 84 72 C 80 92 28 108 26 156 C 24 200 60 224 100 224 C 140 224 176 200 174 156 C 172 108 120 92 116 74 C 110 62 102 48 99 35';
// The cut face sits off-centre: a thick curved rind shows on the left, almost none on the right.
const CUT_T = 'translate(108 152) scale(0.9) translate(-100 -150)';
// Pulp fills the cut face inside a thin band of pith.
const PULP_T = 'translate(108 154) scale(0.82) translate(-100 -150)';
const CORE =
  'M104 110 C 93 128 86 152 91 176 C 94 190 101 199 110 206 C 117 197 123 180 122 158 C 121 136 113 121 104 110 Z';

// Seeded randomness, so the sketch is the same on every visit.
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
const r1 = (n: number) => Math.round(n * 10) / 10;

// The core's spine, and its half-width along it.
const A = { x: 104, y: 112 };
const B = { x: 110, y: 204 };
function nearestOnSpine(x: number, y: number) {
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const t = Math.max(0, Math.min(1, ((x - A.x) * dx + (y - A.y) * dy) / (dx * dx + dy * dy)));
  return { x: A.x + dx * t, y: A.y + dy * t, t };
}
const halfWidth = (t: number) => 15.5 * Math.sin(Math.PI * t) + 1;

// Pulp: short strokes radiating out from the core, like the fibres of a cut fig.
function fibres() {
  const rand = rng(23);
  const out: { d: string; o: number; w: number }[] = [];
  for (let tries = 0; out.length < 420 && tries < 9000; tries++) {
    const x = 36 + rand() * 140;
    const y = 70 + rand() * 154;
    const n = nearestOnSpine(x, y);
    const dist = Math.hypot(x - n.x, y - n.y);
    const edge = halfWidth(n.t);
    if (dist < edge + 2 || dist > 72) continue;
    // Mostly a burst from the core's middle, bent a little toward the spine's normal, plus a wobble.
    const cx = 107;
    const cy = 158;
    const a =
      Math.atan2(0.75 * (y - cy) / Math.hypot(x - cx, y - cy) + 0.25 * (y - n.y) / dist,
                 0.75 * (x - cx) / Math.hypot(x - cx, y - cy) + 0.25 * (x - n.x) / dist) +
      (rand() - 0.5) * 0.45;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const near = Math.max(0, 1 - (dist - edge) / 40); // longer and darker near the core
    const len = 3 + rand() * 5 + near * 6;
    const bend = (rand() - 0.5) * 2.4;
    const x2 = x + ux * len;
    const y2 = y + uy * len;
    out.push({
      d: `M${r1(x)} ${r1(y)} Q${r1((x + x2) / 2 - uy * bend)} ${r1((y + y2) / 2 + ux * bend)} ${r1(x2)} ${r1(y2)}`,
      o: r1(Math.min(1, 0.35 + rand() * 0.35 + near * 0.3)),
      w: r1(0.6 + rand() * 0.6),
    });
  }
  return out;
}
const FIBRES = fibres();

// Seeds: small flecks in a ring just outside the core.
function seeds() {
  const rand = rng(91);
  const out: { x: number; y: number; rx: number; a: number }[] = [];
  for (let tries = 0; out.length < 44 && tries < 4000; tries++) {
    const x = 70 + rand() * 76;
    const y = 100 + rand() * 112;
    const n = nearestOnSpine(x, y);
    const dist = Math.hypot(x - n.x, y - n.y);
    const edge = halfWidth(n.t);
    if (dist < edge + 2.5 || dist > edge + 13) continue;
    out.push({ x: r1(x), y: r1(y), rx: r1(1 + rand() * 0.9), a: Math.round((Math.atan2(y - n.y, x - n.x) * 180) / Math.PI) });
  }
  return out;
}
const SEEDS = seeds();

// Rind: contour lines stepping in from the skin to the cut face, broken like quick pen work.
const RIND = ['34 5 12 4', '22 7 40 5', '50 4 18 8', '16 5 28 3', '40 9 10 4', '26 4 34 6'].map((dash, i) => {
  const f = (i + 1) / 7;
  return {
    t: `translate(${r1(100 + 8 * f)} ${r1(150 + 2 * f)}) scale(${(1 - 0.1 * f).toFixed(3)}) translate(-100 -150)`,
    dash,
    off: i * 17,
    o: r1(0.75 - i * 0.07),
  };
});

// Core: dense strokes running along its length, darker toward the edges.
function coreStrokes() {
  const rand = rng(57);
  const out: { d: string; o: number }[] = [];
  for (let tries = 0; out.length < 150 && tries < 4000; tries++) {
    const x = 86 + rand() * 38;
    const y = 108 + rand() * 100;
    const n = nearestOnSpine(x, y);
    const side = Math.hypot(x - n.x, y - n.y) / halfWidth(n.t);
    if (side > 1.1) continue;
    const len = 4 + rand() * 6;
    const a = Math.atan2(B.y - A.y, B.x - A.x) + (rand() - 0.5) * 0.7 + (x < n.x ? -0.25 : 0.25);
    out.push({
      d: `M${r1(x)} ${r1(y)} L${r1(x + Math.cos(a) * len)} ${r1(y + Math.sin(a) * len)}`,
      o: r1(Math.min(1, 0.3 + side * 0.55 + rand() * 0.2)),
    });
  }
  return out;
}
const CORE_STROKES = coreStrokes();

export function FrescoFig({ href, label }: { href: string; label: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className="block aspect-square w-full overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        {/* A slight tremor in every line, like a hand on rough plaster. */}
        <filter id="fresco-hand" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
        <mask id="fresco-rind" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="260">
          <path d={SKIN} fill="white" stroke="none" />
          <path d={SKIN} transform={CUT_T} fill="black" stroke="none" />
        </mask>
        <clipPath id="fresco-pulp">
          <path d={SKIN} transform={PULP_T} />
        </clipPath>
        <clipPath id="fresco-core">
          <path d={CORE} />
        </clipPath>
      </defs>

      <g filter="url(#fresco-hand)">
        {/* Old plaster: a few flaked edges and specks around the drawing. */}
        <g strokeWidth="0.8" opacity="0.32">
          <path d="M58 360 C 64 352 70 356 74 349 C 77 344 84 347 87 341 C 90 346 97 343 101 349 C 104 354 110 351 113 357" />
          <path d="M70 372 C 76 368 80 371 85 366" />
          <path d="M168 378 C 172 371 178 373 182 366 C 186 360 193 364 198 358 C 201 363 207 360 211 366 C 214 371 221 369 226 374" />
          <path d="M296 356 C 300 351 306 353 309 348 C 312 352 317 350 320 355" />
          <path d="M44 118 C 48 124 46 130 50 136" />
        </g>
        <g fill="currentColor" stroke="none" opacity="0.35">
          <circle cx="352" cy="214" r="2" />
          <circle cx="340" cy="306" r="1.4" />
          <circle cx="72" cy="88" r="1.2" />
          <circle cx="264" cy="386" r="1.6" />
        </g>

        <g transform="translate(200 206) scale(1.62) translate(-104 -138) rotate(-20 100 138)">
          {/* Skin: a confident outline, gone over twice. */}
          <path d={OUTLINE} strokeWidth="1.7" opacity="0.9" />
          <path d={OUTLINE} transform="translate(0.9 -0.7) rotate(0.8 100 138)" strokeWidth="0.7" opacity="0.5" strokeDasharray="60 6 30 5" />

          {/* Stem: a short neck with a cut end. */}
          <ellipse cx="91" cy="35.5" rx="8.2" ry="3.4" transform="rotate(-8 91 35.5)" strokeWidth="1.3" />
          <g strokeWidth="0.7" opacity="0.45">
            <path d="M86 44 C 87 52 87 60 86 66" />
            <path d="M89 42 C 90 50 90 58 89 64" />
          </g>

          {/* Rind: contour hatching on the curved side. */}
          <g mask="url(#fresco-rind)" strokeWidth="0.9">
            {RIND.map((r) => (
              <path key={r.t} d={SKIN} transform={r.t} strokeDasharray={r.dash} strokeDashoffset={r.off} opacity={r.o} />
            ))}
          </g>

          {/* Cut face edge, and the pith line inside it. */}
          <path d={SKIN} transform={CUT_T} strokeWidth="1.5" opacity="0.85" />
          <path d={SKIN} transform={PULP_T} strokeWidth="0.8" strokeDasharray="6 3 14 4" opacity="0.45" />

          {/* Pulp. */}
          <g clipPath="url(#fresco-pulp)">
            {FIBRES.map((f, i) => (
              <path key={i} d={f.d} strokeWidth={f.w} opacity={f.o} />
            ))}
          </g>
          <g fill="currentColor" stroke="none" opacity="0.7">
            {SEEDS.map((s, i) => (
              <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={r1(s.rx * 0.6)} transform={`rotate(${s.a} ${s.x} ${s.y})`} />
            ))}
          </g>

          {/* The core: dense hatching inside a dark edge. The only way in. */}
          <Link href={href} aria-label={label} className="group cursor-pointer outline-none">
            <g clipPath="url(#fresco-core)" strokeWidth="0.8" pointerEvents="none">
              {CORE_STROKES.map((c, i) => (
                <path key={i} d={c.d} opacity={c.o} />
              ))}
              <path d="M104 126 C 99 146 99 170 107 192" strokeWidth="1.6" opacity="0.6" strokeDasharray="10 3 6 4" />
            </g>
            <path
              d={CORE}
              fill="currentColor"
              strokeWidth="1.8"
              className="[fill-opacity:0] transition-[fill-opacity] duration-300 group-hover:[fill-opacity:0.3] group-focus-visible:[fill-opacity:0.3] motion-reduce:transition-none"
            />
            <path d={CORE} transform="translate(1 0.6)" strokeWidth="0.7" opacity="0.5" pointerEvents="none" />
          </Link>
        </g>
      </g>
    </svg>
  );
}
