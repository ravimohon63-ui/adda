import { nextRandom } from './rng';

export interface StarburstOptions {
  points?: number; // 24-32
  outerRadius?: number; // percentage 46-50
  innerRadiusBase?: number; // percentage ~32
  jitter?: number; // percentage ~8
  seed?: number;
}

/**
 * Generates a spiky starburst polygon (24-32 points, irregular inner radius jitter, deterministic seed)
 * as CSS clip-path polygon(...) coordinates in [0%..100%].
 */
export function generateStarburstClipPath(options: StarburstOptions = {}): string {
  const rawPoints = options.points ?? 28;
  const points = Math.max(24, Math.min(32, rawPoints));
  const outerRadius = options.outerRadius ?? 49.5;
  const innerRadiusBase = options.innerRadiusBase ?? 33;
  const jitter = options.jitter ?? 7.5;
  let rngState = options.seed ?? 1998;

  const totalVertices = points * 2;
  const coords: string[] = [];

  for (let i = 0; i < totalVertices; i++) {
    const angle = (i / totalVertices) * Math.PI * 2 - Math.PI / 2;
    const isOuter = i % 2 === 0;

    const r1 = nextRandom(rngState);
    rngState = r1.nextState;
    const r2 = nextRandom(rngState);
    rngState = r2.nextState;

    const radius = isOuter
      ? outerRadius - r1.value * 2.5
      : innerRadiusBase + (r2.value * 2 - 1) * jitter;

    const angleJitter = isOuter ? 0 : (r1.value - 0.5) * 0.05;
    const x = 50 + Math.cos(angle + angleJitter) * radius;
    const y = 50 + Math.sin(angle + angleJitter) * radius;
    coords.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }

  return `polygon(${coords.join(', ')})`;
}
