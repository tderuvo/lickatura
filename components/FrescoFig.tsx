import Link from 'next/link';

/*
  The fig, painted al fresco: a broken fragment of Pompeian wall plaster with
  the house fig on it, ripe and split open, between two fig leaves.
  It takes a sleeve's place on the landing page and is a secret door: only
  the dark heart in the middle is a link. Everything else is just a painting.
  Like the house mark, it never moves; only the heart's colour answers a hover.
  Ids are fixed (prefix "fresco-"): render it once per page.
*/

// The house fig's shapes (components/Fig.tsx), in the same coordinates.
const SKIN =
  'M100 52 C 90 52 86 61 84 70 C 80 92 28 108 26 156 C 24 200 60 224 100 224 C 140 224 176 200 174 156 C 172 108 120 92 116 70 C 114 61 110 52 100 52 Z';
const STEM = 'M100 52 C 99 42 102 33 110 26';
const FLESH =
  'M100 84 C 94 106 47 120 46 160 C 45 194 74 207 100 207 C 126 207 155 194 154 160 C 153 120 106 106 100 84 Z';
const HEART = 'M100 120 C 86 142 85 172 100 196 C 115 172 114 142 100 120 Z';
const PULP = 'translate(100 166) scale(0.84) translate(-100 -166)';

// A lobed fig leaf, base at the origin, growing upwards.
const LEAF =
  'M0 0 C -8 -10 -30 -12 -52 -8 C -70 -6 -86 -18 -80 -34 C -96 -38 -104 -56 -92 -66 C -106 -80 -98 -104 -76 -102 C -74 -120 -52 -126 -40 -112 C -34 -128 -16 -138 0 -140 C 16 -138 34 -128 40 -112 C 52 -126 74 -120 76 -102 C 98 -104 106 -80 92 -66 C 104 -56 96 -38 80 -34 C 86 -18 70 -6 52 -8 C 30 -12 8 -10 0 0 Z';
const VEINS =
  'M0 -4 L0 -128 M0 -22 C -24 -26 -48 -30 -70 -40 M0 -22 C 24 -26 48 -30 70 -40 M0 -48 C -30 -60 -60 -74 -84 -86 M0 -48 C 30 -60 60 -74 84 -86 M0 -72 C -14 -86 -28 -98 -42 -108 M0 -72 C 14 -86 28 -98 42 -108';

// The edge of the broken plaster.
const FRAGMENT =
  'M22 31 L58 24 L96 29 L132 22 L176 27 L214 21 L262 28 L304 22 L338 27 L377 33 L373 74 L379 118 L372 163 L378 214 L371 262 L377 300 L369 331 L344 346 L336 379 L288 372 L246 378 L196 371 L150 377 L108 372 L66 378 L27 371 L24 326 L18 282 L25 236 L19 188 L26 142 L20 96 L25 62 Z';

// Seeds scattered through the pulp: a fixed pseudo-random spray, so the
// painting is the same on every visit.
function seedSpray() {
  let s = 7;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const seeds: { x: number; y: number; r: number; a: number }[] = [];
  while (seeds.length < 46) {
    const x = 58 + rand() * 84;
    const y = 112 + rand() * 88;
    const nx = (x - 100) / 44;
    const ny = (y - 166) / 40;
    if (nx * nx + ny * ny > 1) continue; // outside the pulp
    if (Math.abs(x - 100) < 17 && y > 116 && y < 200) continue; // keep the heart clear
    seeds.push({ x, y, r: 1.3 + rand() * 1.1, a: rand() * 180 });
  }
  return seeds;
}
const SEEDS = seedSpray();
const STRANDS = Array.from({ length: 28 }, (_, i) => (i / 28) * Math.PI * 2);

export function FrescoFig({ href, label }: { href: string; label: string }) {
  return (
    <svg viewBox="0 0 400 400" className="block aspect-square w-full">
      <defs>
        {/* Plaster: fine grain plus big soft blotches where the pigment faded. */}
        <filter id="fresco-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="fine" />
          <feColorMatrix in="fine" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.27  0 0 0 0 0.18  0 0 0 -1.6 1.05" />
        </filter>
        <filter id="fresco-blotch" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="11" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.62  0 0 0 0 0.48  0 0 0 0 0.3  0 0 0 1.4 -0.55" />
        </filter>
        <clipPath id="fresco-wall">
          <path d={FRAGMENT} />
        </clipPath>
        <clipPath id="fresco-pulp">
          <path d={FLESH} transform={PULP} />
        </clipPath>
        <radialGradient id="fresco-skin" cx="0.38" cy="0.42" r="0.7">
          <stop offset="0" stopColor="#8d4d6f" />
          <stop offset="0.55" stopColor="#5f2b4c" />
          <stop offset="1" stopColor="#3b1832" />
        </radialGradient>
        <radialGradient id="fresco-flesh" cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#d8735a" />
          <stop offset="0.7" stopColor="#bf4a42" />
          <stop offset="1" stopColor="#a8363a" />
        </radialGradient>
        <linearGradient id="fresco-leaf" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6b7a4c" />
          <stop offset="1" stopColor="#879461" />
        </linearGradient>
      </defs>

      <g clipPath="url(#fresco-wall)">
        {/* The wall: cream plaster inside a Pompeian red border. */}
        <rect width="400" height="400" fill="#efe2c6" />
        <rect x="34" y="34" width="332" height="332" fill="none" stroke="#a5392b" strokeWidth="16" />
        <rect x="53" y="53" width="294" height="294" fill="none" stroke="#c79a4c" strokeWidth="2.5" />
        <rect x="59" y="59" width="282" height="282" fill="none" stroke="#c79a4c" strokeWidth="1" opacity="0.7" />
        {/* Little painted rosettes at the frame's corners. */}
        <g fill="#c79a4c">
          {[53, 347].flatMap((x) =>
            [53, 347].map((y) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <circle r="5" />
                <circle r="2" fill="#a5392b" />
              </g>
            )),
          )}
        </g>

        {/* Leaves behind the fruit. */}
        <g stroke="#4f5c36" strokeWidth="2.5" strokeLinejoin="round">
          <g transform="translate(188 170) rotate(-48) scale(0.78)">
            <path d={LEAF} fill="url(#fresco-leaf)" />
            <path d={VEINS} fill="none" stroke="#d9c58e" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          </g>
          <g transform="translate(218 166) rotate(42) scale(0.68)">
            <path d={LEAF} fill="url(#fresco-leaf)" />
            <path d={VEINS} fill="none" stroke="#d9c58e" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          </g>
        </g>

        {/* The fig, the house mark's shape, painted. */}
        <g transform="translate(200 226) scale(1.12) translate(-100 -138) rotate(-14 100 135)" strokeLinecap="round" strokeLinejoin="round">
          <path d={STEM} fill="none" stroke="#5e4a24" strokeWidth="8" />
          <path d={SKIN} fill="url(#fresco-skin)" stroke="#2c1224" strokeWidth="4" />
          {/* Brushed light on the skin. */}
          <path d="M70 108 C 52 124 42 144 41 166" fill="none" stroke="#b78aa6" strokeWidth="5" opacity="0.55" />
          <path d="M160 140 C 164 156 164 176 156 192" fill="none" stroke="#24101e" strokeWidth="4" opacity="0.35" />
          <g fill="none" stroke="#a97896" strokeWidth="1.6" opacity="0.6">
            <path d="M92 66 C 90 74 88 80 86 84" />
            <path d="M108 66 C 110 74 112 80 114 84" />
          </g>
          {/* Pith, then pulp. */}
          <path d={FLESH} fill="#f1dcae" stroke="#e1c48a" strokeWidth="2" />
          <path d={FLESH} transform={PULP} fill="url(#fresco-flesh)" />
          <g clipPath="url(#fresco-pulp)" stroke="#f4c1a6" strokeWidth="1.3" opacity="0.55">
            {STRANDS.map((a) => (
              <line
                key={a}
                x1={100 + Math.cos(a) * 14}
                y1={160 + Math.sin(a) * 30}
                x2={100 + Math.cos(a) * 70}
                y2={160 + Math.sin(a) * 70}
              />
            ))}
          </g>
          <g fill="#ebc57a" stroke="#8a5a1c" strokeWidth="0.6">
            {SEEDS.map((d, i) => (
              <ellipse key={i} cx={d.x} cy={d.y} rx={d.r} ry={d.r * 0.7} transform={`rotate(${d.a} ${d.x} ${d.y})`} />
            ))}
          </g>
          {/* The house fig's six seeds, as gold drops. */}
          <g fill="#e2ad48" stroke="#7a4c14" strokeWidth="1">
            {[
              [80, 144],
              [120, 144],
              [70, 168],
              [130, 168],
              [80, 190],
              [120, 190],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.2" />
            ))}
          </g>

          {/* The core: the only way in. */}
          <Link href={href} aria-label={label} className="group cursor-pointer outline-none">
            <path
              d={HEART}
              className="fill-[#6e1430] stroke-[#3f0a1c] transition-colors duration-300 group-hover:fill-[#a3203f] group-focus-visible:fill-[#a3203f] group-focus-visible:stroke-[#e2ad48] motion-reduce:transition-none"
              strokeWidth="2"
            />
          </Link>
        </g>

        {/* Age: grain, fading, a couple of hairline cracks. */}
        <g pointerEvents="none">
          <rect width="400" height="400" filter="url(#fresco-blotch)" opacity="0.5" style={{ mixBlendMode: 'multiply' }} />
          <rect width="400" height="400" filter="url(#fresco-grain)" opacity="0.3" style={{ mixBlendMode: 'multiply' }} />
          <g fill="none" stroke="#7a6142" strokeWidth="0.9" opacity="0.45">
            <path d="M377 118 L352 128 L338 124 L318 140 L309 138" />
            <path d="M66 378 L74 356 L70 344 L82 330" />
            <path d="M22 96 L40 104 L48 100" />
          </g>
        </g>
      </g>

      {/* The broken edge, slightly darker. */}
      <path d={FRAGMENT} fill="none" stroke="#c9b48e" strokeWidth="1.5" pointerEvents="none" />
    </svg>
  );
}
