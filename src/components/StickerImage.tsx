import React from 'react';
import { seededRange, hashString } from '../game/rng';

interface StickerImageProps {
  slotId: string;
  src: string | null;
  alt: string;
  kind: 'character' | 'prop';
  width: number;
  height: number;
  rotationDeg?: number;
  className?: string;
  imgClassName?: string;
  animClassName?: string;
}

/**
 * Renders either:
 * 1) Real uploaded / loaded PNG inside a static die-cut white-border + black-shadow wrapper
 * 2) Clearly labelled PLACEHOLDER sticker (flat grey-white rounded silhouette, pixel slotId, diagonal ASSET MISSING stripe)
 */
export const StickerImage: React.FC<StickerImageProps> = ({
  slotId,
  src,
  alt,
  kind,
  width,
  height,
  rotationDeg,
  className = '',
  imgClassName = '',
  animClassName = '',
}) => {
  const defaultRot = seededRange(hashString(slotId), -5.5, 5.5);
  const angle = rotationDeg !== undefined ? rotationDeg : defaultRot;

  return (
    <div
      className={`relative flex items-end justify-center ${className}`}
      style={{
        width,
        height,
        transform: `rotate(${angle.toFixed(2)}deg)`,
      }}
    >
      <div
        className={`w-full h-full flex items-end justify-center ${animClassName}`}
      >
        {src ? (
          <div className="diecut-sticker-filter w-full h-full flex items-end justify-center">
            <img
              src={src}
              alt={alt}
              draggable={false}
              className={`max-w-full max-h-full object-contain select-none ${imgClassName}`}
            />
          </div>
        ) : (
          <PlaceholderCutout slotId={slotId} kind={kind} />
        )}
      </div>
    </div>
  );
};

const PlaceholderCutout: React.FC<{
  slotId: string;
  kind: 'character' | 'prop';
}> = ({ slotId, kind }) => {
  if (kind === 'character') {
    return (
      <div
        className="relative w-[84%] h-[94%] flex flex-col items-center justify-end overflow-visible"
        aria-label={`Missing asset placeholder for ${slotId}`}
      >
        {/* Simple flat grey-white rounded silhouette: head + torso */}
        <div
          className="w-[36%] aspect-square rounded-full bg-[#ECECEC] border-[3px] border-[#111111] shadow-[0_0_0_3px_#FFFFFF] mb-[-10px] z-10"
        />
        <div
          className="w-[84%] h-[68%] rounded-t-[44px] rounded-b-[0px] bg-[#E2E2E2] border-[3px] border-[#111111] shadow-[0_0_0_3px_#FFFFFF,6px_6px_0_3px_#111111] relative flex flex-col items-center justify-center px-2 overflow-hidden"
        >
          {/* Diagonal ASSET MISSING stripe */}
          <div className="w-[150%] py-1.5 missing-stripes border-y-[3px] border-[#111111] -rotate-12 flex items-center justify-center mb-3">
            <span className="bg-[#FFE500] text-[#111111] font-pixel text-[12px] font-bold px-2 py-0.5 border-[3px] border-[#111111] tracking-wider whitespace-nowrap">
              ASSET MISSING
            </span>
          </div>
          {/* Pixel slot ID */}
          <div className="bg-white border-[3px] border-[#111111] px-2 py-1 text-center z-10 max-w-[96%]">
            <div className="font-pixel text-[12px] font-bold text-[#111111] whitespace-nowrap leading-tight">
              {slotId}
            </div>
            <div className="font-pixel text-[10px] text-[#E8212B] leading-tight">
              PLACEHOLDER
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-[88%] h-[86%] rounded-none bg-[#E6E6E6] border-[3px] border-[#111111] shadow-[0_0_0_3px_#FFFFFF,6px_6px_0_3px_#111111] flex flex-col items-center justify-center p-2 overflow-hidden"
      aria-label={`Missing asset placeholder for ${slotId}`}
    >
      <div className="w-[160%] py-1 missing-stripes border-y-[3px] border-[#111111] -rotate-12 flex items-center justify-center mb-2">
        <span className="bg-[#FFE500] text-[#111111] font-pixel text-[11px] font-bold px-2 border-[3px] border-[#111111] whitespace-nowrap">
          ASSET MISSING
        </span>
      </div>
      <div className="bg-white border-[3px] border-[#111111] px-2 py-0.5 text-center z-10 max-w-[96%]">
        <div className="font-pixel text-[12px] font-bold text-[#111111] whitespace-nowrap leading-tight">
          {slotId}
        </div>
      </div>
    </div>
  );
};
