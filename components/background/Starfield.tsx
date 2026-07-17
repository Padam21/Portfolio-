/**
 * Static, deterministic star field. Seeded PRNG keeps server/client output
 * identical (no hydration mismatch) and the whole layer costs zero JS —
 * only a handful of stars twinkle via a CSS keyframe.
 */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1440;
const H = 810;

interface Star {
  x: number;
  y: number;
  r: number;
  o: number;
  twinkle?: number;
}

function buildStars(): { far: Star[]; near: Star[]; crosses: Star[] } {
  const rand = mulberry32(21870);
  const far: Star[] = [];
  const near: Star[] = [];
  const crosses: Star[] = [];

  for (let i = 0; i < 110; i++) {
    far.push({
      x: rand() * W,
      y: rand() * H,
      r: 0.4 + rand() * 0.5,
      o: 0.12 + rand() * 0.3,
    });
  }
  for (let i = 0; i < 34; i++) {
    near.push({
      x: rand() * W,
      y: rand() * H,
      r: 0.8 + rand() * 0.7,
      o: 0.35 + rand() * 0.45,
      twinkle: i % 6 === 0 ? rand() * 6 : undefined,
    });
  }
  for (let i = 0; i < 5; i++) {
    crosses.push({
      x: rand() * W,
      y: rand() * H,
      r: 3 + rand() * 4,
      o: 0.5 + rand() * 0.4,
      twinkle: i % 2 === 0 ? rand() * 6 : undefined,
    });
  }
  return { far, near, crosses };
}

const { far, near, crosses } = buildStars();

/** Two seeded galaxy smudges — concentric soft ellipses, no filters. */
function Galaxy({
  x,
  y,
  s,
  a,
}: {
  x: number;
  y: number;
  s: number;
  a: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
      fill="var(--color-cream)"
    >
      <ellipse rx={10} ry={3.2} opacity={0.05} />
      <ellipse rx={6} ry={2} opacity={0.08} />
      <ellipse rx={2.6} ry={1} opacity={0.16} />
      <circle r={0.7} opacity={0.5} />
    </g>
  );
}

export function Starfield() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      aria-hidden="true"
    >
      <g fill="var(--color-cream)">
        {far.map((s, i) => (
          <circle key={`f${i}`} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
        ))}
        {near.map((s, i) => (
          <circle
            key={`n${i}`}
            cx={s.x}
            cy={s.y}
            r={s.r}
            opacity={s.o}
            className={s.twinkle !== undefined ? "animate-twinkle" : undefined}
            style={
              s.twinkle !== undefined
                ? { animationDelay: `${s.twinkle}s` }
                : undefined
            }
          />
        ))}
        {crosses.map((s, i) => (
          <path
            key={`c${i}`}
            d={`M${s.x} ${s.y - s.r} L${s.x} ${s.y + s.r} M${s.x - s.r} ${s.y} L${s.x + s.r} ${s.y}`}
            stroke="var(--color-cream)"
            strokeWidth={0.6}
            opacity={s.o}
            className={s.twinkle !== undefined ? "animate-twinkle" : undefined}
            style={
              s.twinkle !== undefined
                ? { animationDelay: `${s.twinkle}s` }
                : undefined
            }
          />
        ))}
      </g>
      <Galaxy x={1236} y={166} s={2.4} a={-28} />
      <Galaxy x={218} y={648} s={1.7} a={18} />
    </svg>
  );
}
