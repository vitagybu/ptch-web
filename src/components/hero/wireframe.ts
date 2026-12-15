/**
 * Axonometric wireframe of three building volumes on a site plot, rotated
 * about the vertical axis. Shared by the server render (first frame) and the
 * browser script (slow rotation), so it looks the same with JS off.
 */
interface Block { x: number; z: number; w: number; d: number; h: number; floors: number; cols: number }

const BLOCKS: Block[] = [
  { x: -0.55, z: 0.1, w: 1.0, d: 0.8, h: 2.4, floors: 8, cols: 4 },
  { x: 0.75, z: -0.35, w: 0.9, d: 0.9, h: 1.45, floors: 5, cols: 3 },
  { x: 0.55, z: 0.95, w: 0.8, d: 0.6, h: 0.8, floors: 3, cols: 3 },
];
const PLOT = { w: 3.4, d: 2.9 };
const S = 100;            // units → px
const TILT = 0.52;        // camera elevation (rad)
const COS_T = Math.cos(TILT), SIN_T = Math.sin(TILT);

export const VIEWBOX = '-250 -285 500 420';
export const START_ANGLE = 0.62;
/** One full turn, in seconds. */
export const PERIOD = 120;

type V = [number, number, number];

function projector(angle: number) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return ([x, y, z]: V) => {
    const rx = x * c - z * s;
    const rz = x * s + z * c;
    return `${(rx * S).toFixed(1)},${((-y * COS_T + rz * SIN_T) * S).toFixed(1)}`;
  };
}

const lerp = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const lift = ([x, , z]: V, y: number): V => [x, y, z];

/** SVG path data for the building volumes at the given rotation. */
export function buildings(angle: number): string {
  const P = projector(angle);
  const out: string[] = [];
  const loop = (pts: V[]) => out.push('M' + pts.map(P).join('L') + 'Z');
  const line = (a: V, b: V) => out.push(`M${P(a)}L${P(b)}`);

  for (const b of BLOCKS) {
    const hw = b.w / 2, hd = b.d / 2;
    const base: V[] = [[b.x - hw, 0, b.z - hd], [b.x + hw, 0, b.z - hd], [b.x + hw, 0, b.z + hd], [b.x - hw, 0, b.z + hd]];
    for (let f = 0; f <= b.floors; f++) loop(base.map((v) => lift(v, (b.h * f) / b.floors)));
    base.forEach((v, i) => {
      const next = base[(i + 1) % 4];
      const n = i % 2 === 0 ? b.cols : Math.max(1, Math.round((b.cols * b.d) / b.w));
      for (let k = 0; k < n; k++) {
        const p = lerp(v, next, k / n);
        line(p, lift(p, b.h));
      }
    });
  }
  return out.join('');
}

/** SVG path data for the site plot outline (drawn dashed). */
export function plot(angle: number): string {
  const P = projector(angle);
  const w = PLOT.w / 2, d = PLOT.d / 2;
  const pts: V[] = [[-w, 0, -d], [w, 0, -d], [w, 0, d], [-w, 0, d]];
  return 'M' + pts.map(P).join('L') + 'Z';
}
