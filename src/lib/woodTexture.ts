// Generates a seamless wood-grain tile once at startup and exposes it as CSS variables:
//   --wood-h  grain running left to right (frames, buttons, horizontal markers)
//   --wood-v  grain running top to bottom (the rail strip, vertical markers)
// A fixed seed keeps the grain identical on every visit. If canvas is unavailable,
// the gradient fallbacks defined in index.css stay in place.

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Tileable value noise: repeats every `px` × `py` lattice cells. Returns 0..1. */
function makeNoise(seed: number) {
  const rand = mulberry32(seed)
  const perm = new Uint8Array(256).map((_, i) => i)
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[perm[i], perm[j]] = [perm[j], perm[i]]
  }
  const vals = Float32Array.from({ length: 256 }, () => rand())
  const at = (x: number, y: number) => vals[perm[(perm[x & 255] + y) & 255]]

  return (x: number, y: number, px: number, py: number) => {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const xf = x - xi
    const yf = y - yi
    const x0 = ((xi % px) + px) % px
    const y0 = ((yi % py) + py) % py
    const x1 = (x0 + 1) % px
    const y1 = (y0 + 1) % py
    const u = xf * xf * (3 - 2 * xf)
    const v = yf * yf * (3 - 2 * yf)
    const a = at(x0, y0) + (at(x1, y0) - at(x0, y0)) * u
    const b = at(x0, y1) + (at(x1, y1) - at(x0, y1)) * u
    return a + (b - a) * v
  }
}

const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)))
  return t * t * (3 - 2 * t)
}

/** Colors of a wood's lightest earlywood and darkest latewood. */
export type WoodColors = { light: [number, number, number]; dark: [number, number, number] }

const DEFAULT_WOOD: WoodColors = { light: [172, 116, 70], dark: [84, 49, 25] }

/** Woods for the nav tabs, in nav order. */
export const TAB_WOODS: { name: string; seed: number; colors: WoodColors }[] = [
  { name: 'maple', seed: 11, colors: { light: [226, 196, 148], dark: [172, 132, 86] } },
  { name: 'oak', seed: 23, colors: { light: [200, 152, 92], dark: [122, 82, 40] } },
  { name: 'cherry', seed: 37, colors: { light: [184, 102, 62], dark: [102, 44, 22] } },
  { name: 'walnut', seed: 41, colors: { light: [128, 90, 60], dark: [54, 33, 20] } },
]

/**
 * Renders a seamless `w` × `h` tile with grain running along x. Returns RGBA pixels.
 * Detail is scaled to the tile size, so the grain looks the same at any size.
 */
export function renderWood(w: number, h: number, seed = 7, colors: WoodColors = DEFAULT_WOOD): Uint8ClampedArray<ArrayBuffer> {
  const { light: LIGHT, dark: DARK } = colors
  // Lattice counts were tuned on a 512 × 256 tile; scale them and keep them whole so the tile still repeats.
  const sx = (n: number) => Math.max(1, Math.round((n * w) / 512))
  const sy = (n: number) => Math.max(1, Math.round((n * h) / 256))
  const noise = makeNoise(seed)
  const fbm = (x: number, y: number, px: number, py: number, octaves: number) => {
    let sum = 0
    let amp = 0.5
    let norm = 0
    for (let o = 0; o < octaves; o++) {
      const f = 2 ** o
      sum += noise(x * f, y * f, px * f, py * f) * amp
      norm += amp
      amp *= 0.5
    }
    return sum / norm
  }

  const RINGS = sy(9) // growth rings across the tile; must be a whole number to tile
  const BX = sx(2), BY = sy(1), WX = sx(6), WY = sy(4)
  const F1X = sx(6), F1Y = sy(120), F2X = sx(16), F2Y = sy(240)
  const PX = sx(60), PY = sy(220)
  const out = new Uint8ClampedArray(w * h * 4)

  for (let y = 0; y < h; y++) {
    const v = y / h
    for (let x = 0; x < w; x++) {
      const u = x / w

      // Rings, bent by slow wandering plus a little wobble.
      const bend = (fbm(u * BX, v * BY, BX, BY, 3) - 0.5) * 1.8 + (fbm(u * WX, v * WY, WX, WY, 2) - 0.5) * 0.18
      const d = v * RINGS + bend
      const phase = d - Math.floor(d)
      // Latewood: a thin dark line that fades in and ends sharply, like real rings.
      const late = smoothstep(0.72, 0.93, phase) * (1 - smoothstep(0.94, 0.995, phase))

      // Long thin fibers running with the grain, plus a finer layer.
      const fiber = noise(u * F1X, v * F1Y, F1X, F1Y) - 0.5 + (noise(u * F2X, v * F2Y, F2X, F2Y) - 0.5) * 0.6
      // Short dark pores.
      const pore = smoothstep(0.82, 0.94, noise(u * PX, v * PY, PX, PY))
      // Broad tone drift so the board isn't uniform.
      const tone = fbm(u * BX, v * BY, BX, BY, 2) - 0.5

      const t = Math.min(1, Math.max(0, 0.24 + late * 0.42 + fiber * 0.22 + pore * 0.2 + tone * 0.28))
      const i = (y * w + x) * 4
      out[i] = LIGHT[0] + (DARK[0] - LIGHT[0]) * t
      out[i + 1] = LIGHT[1] + (DARK[1] - LIGHT[1]) * t
      out[i + 2] = LIGHT[2] + (DARK[2] - LIGHT[2]) * t
      out[i + 3] = 255
    }
  }
  return out
}

/** Tile size in pixels. It's drawn at half this size in CSS so it stays sharp on high-density screens. */
export const WOOD_TILE = { w: 512, h: 256 }

function toCanvas(w: number, h: number, pixels: Uint8ClampedArray<ArrayBuffer>) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (!ctx) return null
  ctx.putImageData(new ImageData(pixels, w, h), 0, 0)
  return c
}

/** Tab-marker tile size. Markers are small, so these tiles are too, which keeps them quick to make. */
export const TAB_TILE = { w: 256, h: 64 }

/**
 * Sets --wood-tab-1 … --wood-tab-4, one wood per nav tab. Runs after the first paint
 * (the markers show plain colors until then) so it never delays the page appearing.
 */
export function applyTabWoods() {
  const run = () => {
    try {
      const { w, h } = TAB_TILE
      const root = document.documentElement.style
      TAB_WOODS.forEach((wood, i) => {
        const c = toCanvas(w, h, renderWood(w, h, wood.seed, wood.colors))
        if (c) root.setProperty(`--wood-tab-${i + 1}`, `url(${c.toDataURL('image/jpeg', 0.9)})`)
      })
    } catch {
      // Keep the plain-color fallback.
    }
  }
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 500 })
  else setTimeout(run, 50)
}

export function applyWoodTexture(seed = 7) {
  try {
    const { w, h } = WOOD_TILE
    const horiz = toCanvas(w, h, renderWood(w, h, seed))
    if (!horiz) return

    const vert = document.createElement('canvas')
    vert.width = h
    vert.height = w
    const vctx = vert.getContext('2d')
    if (!vctx) return
    vctx.translate(h, 0)
    vctx.rotate(Math.PI / 2)
    vctx.drawImage(horiz, 0, 0)

    const root = document.documentElement.style
    root.setProperty('--wood-h', `url(${horiz.toDataURL('image/jpeg', 0.9)})`)
    root.setProperty('--wood-v', `url(${vert.toDataURL('image/jpeg', 0.9)})`)
  } catch {
    // Keep the CSS fallback.
  }
}
