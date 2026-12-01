import type { ArtKind } from '../data/content'

// Simple line drawings used until real screenshots are added.
const INK = 'var(--ink)'
const WOOD = 'var(--wood)'
const LINE = 'var(--line)'

const GRID_ON = new Set([3, 7, 12, 13, 18, 24, 25, 26, 31, 36])

export default function ProjectArt({ kind }: { kind: ArtKind }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {kind === 'trail' && (
        <>
          <path d="M10 170 L70 110 L110 140 L170 60 L220 110 L260 80 L310 130" stroke={LINE} strokeWidth="2" />
          <path
            d="M20 180 C80 150 100 120 150 120 S230 70 300 40"
            stroke={WOOD}
            strokeWidth="4"
            strokeDasharray="2 10"
            strokeLinecap="square"
          />
          <rect x="292" y="32" width="16" height="16" fill={INK} />
        </>
      )}
      {kind === 'bars' && (
        <>
          {[60, 95, 40, 120, 80, 140, 105].map((h, i) => (
            <rect key={i} x={28 + i * 40} y={180 - h} width="24" height={h} fill={i === 5 ? WOOD : LINE} />
          ))}
          <path d="M16 180 H304" stroke={INK} strokeWidth="2" />
        </>
      )}
      {kind === 'grid' &&
        Array.from({ length: 40 }, (_, i) => {
          const on = GRID_ON.has(i)
          return (
            <rect
              key={i}
              x={40 + (i % 10) * 24}
              y={40 + Math.floor(i / 10) * 30}
              width="18"
              height="18"
              fill={on ? WOOD : 'none'}
              stroke={on ? WOOD : LINE}
              strokeWidth="2"
            />
          )
        })}
      {kind === 'line' && (
        <>
          <path d="M16 40 H304 M16 100 H304 M16 160 H304" stroke={LINE} strokeWidth="1" />
          <path
            d="M16 150 L60 140 L100 146 L140 120 L180 128 L210 50 L240 132 L280 118 L304 124"
            stroke={INK}
            strokeWidth="2.5"
          />
          <rect x="202" y="42" width="16" height="16" fill={WOOD} />
        </>
      )}
    </svg>
  )
}
