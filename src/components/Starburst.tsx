import React, { useMemo } from 'react';
import { generateStarburstClipPath } from '../game/geometry';

interface StarburstProps {
  width: number;
  height: number;
  seed?: number;
  points?: number;
  fillColor?: string;
  outlineColor?: string;
  outlinePx?: number;
  className?: string;
  children?: React.ReactNode;
}

export const Starburst: React.FC<StarburstProps> = ({
  width,
  height,
  seed = 1998,
  points = 28,
  fillColor = '#FFE500',
  outlineColor = '#111111',
  outlinePx = 3,
  className = '',
  children,
}) => {
  const outerClip = useMemo(
    () =>
      generateStarburstClipPath({
        seed,
        points,
        outerRadius: 49.5,
        innerRadiusBase: 33,
        jitter: 7,
      }),
    [seed, points]
  );

  const innerClip = useMemo(
    () =>
      generateStarburstClipPath({
        seed,
        points,
        outerRadius: 48.5,
        innerRadiusBase: 32,
        jitter: 7,
      }),
    [seed, points]
  );

  const hasPositionClass =
    className.includes('absolute') || className.includes('fixed');

  return (
    <div
      className={`${hasPositionClass ? '' : 'relative'} shrink-0 flex items-center justify-center pointer-events-none ${className}`}
      style={{ width, height }}
    >
      {/* Hard 6px 6px offset drop shadow burst */}
      <div
        className="absolute"
        style={{
          inset: 0,
          transform: 'translate(6px, 6px)',
          backgroundColor: '#111111',
          clipPath: outerClip,
        }}
      />
      {/* Black outline burst */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: outlineColor,
          clipPath: outerClip,
        }}
      />
      {/* Inner yellow/accent burst */}
      <div
        className="absolute"
        style={{
          top: outlinePx,
          left: outlinePx,
          right: outlinePx,
          bottom: outlinePx,
          backgroundColor: fillColor,
          clipPath: innerClip,
        }}
      />
      {children && (
        <div className="relative z-10 flex flex-col items-center justify-center text-center pointer-events-auto">
          {children}
        </div>
      )}
    </div>
  );
};
