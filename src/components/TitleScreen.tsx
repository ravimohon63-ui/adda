import React from 'react';
import { AssetMap } from '../hooks/useAssets';
import { soundEngine } from '../utils/sound';
import { FlyerStamp } from './FlyerStamp';
import { Starburst } from './Starburst';
import { StickerImage } from './StickerImage';

interface TitleScreenProps {
  assets: AssetMap;
  coreFilledCount: number;
  coreTotalCount: number;
  isMuted: boolean;
  onPlay: () => void;
  onHowTo: () => void;
  onAssets: () => void;
  onToggleMute: () => void;
}

const TITLE_LETTERS = [
  { ch: 'A', y: -6, rot: -4, sx: 1.3, sy: 0.8 },
  { ch: 'D', y: 5, rot: 2, sx: 1.26, sy: 0.82 },
  { ch: 'D', y: -4, rot: -2, sx: 1.3, sy: 0.8 },
  { ch: 'A', y: 6, rot: 3, sx: 1.28, sy: 0.81 },
];

export const TitleScreen: React.FC<TitleScreenProps> = ({
  assets,
  coreFilledCount,
  coreTotalCount,
  isMuted,
  onPlay,
  onHowTo,
  onAssets,
  onToggleMute,
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col justify-between px-12 py-10">
      {/* Outer 12% margin pasted edge stickers (middle 60% remains calm) */}
      <div className="absolute -left-12 bottom-20 pointer-events-none z-10">
        <StickerImage
          slotId="prop_kettle"
          src={assets.prop_kettle?.src ?? null}
          alt="Tea Kettle"
          kind="prop"
          width={220}
          height={190}
          rotationDeg={-10}
        />
      </div>
      <div className="absolute right-[300px] -top-12 pointer-events-none z-10">
        <StickerImage
          slotId="prop_newspaper"
          src={assets.prop_newspaper?.src ?? null}
          alt="Bengali Newspaper"
          kind="prop"
          width={240}
          height={170}
          rotationDeg={-7}
        />
      </div>

      {/* Top Strip: max 3 microcopy stickers across entire screen + Mute control */}
      <div className="relative z-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <FlyerStamp
            text="SINCE 1998"
            variant="oval"
            bgColor="#FFE500"
            rotation={-3}
          />
          <FlyerStamp
            text="QUALITY"
            variant="hex"
            bgColor="#E8212B"
            textColor="#FFFFFF"
            rotation={2}
          />
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            soundEngine.playClack();
            onToggleMute();
          }}
          className="flyer-btn bg-white text-[#111111] font-pixel text-[15px] font-bold px-6 py-3"
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        >
          SOUND: {isMuted ? 'OFF [M]' : 'ON [M]'}
        </button>
      </div>

      {/* Center Hero Split */}
      <div className="relative z-20 flex items-center justify-between flex-1 gap-12 px-10">
        {/* Left: Primary Focal Lockup + Play CTA */}
        <div className="flex flex-col items-start max-w-[960px]">
          <div className="bg-[#111111] text-[#FFE500] font-pixel text-[15px] px-4 py-1.5 mb-6 border-[3px] border-[#111111] shadow-[6px_6px_0_#111111]">
            DHAKA TEA-STALL CONVERSATION GAME
          </div>

          {/* Warped Pixel Headline ADDA (Display: 112px) */}
          <div className="flex items-baseline gap-6 mb-4 pl-2">
            {TITLE_LETTERS.map((item, i) => (
              <span
                key={i}
                className="font-pixel font-bold inline-block magenta-outline-text select-none leading-none text-[112px]"
                style={{
                  transform: `translateY(${item.y}px) scale(${item.sx}, ${item.sy}) rotate(${item.rot}deg)`,
                  transformOrigin: 'center bottom',
                }}
              >
                {item.ch}
              </span>
            ))}
          </div>

          {/* Bangla Subtitle আড্ডা + Solid Readable Callout */}
          <div className="flex items-center gap-8 mb-10 pl-1">
            <span
              className="font-bangla font-extrabold inline-block magenta-outline-text leading-none text-[112px]"
              style={{
                transform: 'scale(1.16, 0.82) rotate(-2deg)',
              }}
            >
              আড্ডা
            </span>

            <div className="bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-6 py-4">
              <div className="font-bangla font-extrabold text-[24px] text-[#111111] leading-snug">
                চা ঠান্ডা হওয়ার আগেই আসল কথায় আনো!
              </div>
              <div className="font-pixel text-[15px] text-[#E8212B] font-bold mt-1">
                STEER THE GOSSIP BEFORE THE CHAI COOLS
              </div>
            </div>
          </div>

          {/* CTA Buttons (24px gutter, 3 colors max per button) */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              data-start="true"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClack();
                onPlay();
              }}
              className="flyer-btn bg-[#FFE500] text-[#111111] px-12 py-5 flex flex-col items-center"
            >
              <span className="font-bangla font-extrabold text-[24px] text-[#111111] leading-tight">
                PLAY · খেলা শুরু করুন
              </span>
              <span className="font-pixel text-[15px] text-[#E8212B] font-bold mt-1">
                PRESS ENTER TO START
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClack();
                onHowTo();
              }}
              className="flyer-btn bg-white text-[#111111] px-8 py-5 flex flex-col items-center"
            >
              <span className="font-bangla font-bold text-[24px] leading-tight">
                HOW TO PLAY
              </span>
              <span className="font-pixel text-[15px] text-[#1E6FD9] font-bold mt-1">
                RULES &amp; CALLOUTS
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClack();
                onAssets();
              }}
              className="flyer-btn bg-white text-[#111111] px-8 py-5 flex flex-col items-center"
            >
              <span className="font-bangla font-bold text-[24px] leading-tight">
                ASSETS
              </span>
              <span className="font-pixel text-[15px] text-[#E040C8] font-bold mt-1 tabular-nums">
                {coreFilledCount}/{coreTotalCount} SLOTS [A]
              </span>
            </button>
          </div>
        </div>

        {/* Right: Single Starburst + Shamim Sticker + Price Tag */}
        <div className="relative shrink-0 flex items-center justify-center w-[620px] h-[660px]">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Starburst
              width={580}
              height={580}
              seed={1998}
              points={28}
              fillColor="#FFE500"
              outlinePx={3}
            />
          </div>

          <div className="relative z-10">
            <StickerImage
              slotId="char_shamim"
              src={assets.char_shamim?.src ?? null}
              alt="Shamim Bhai"
              kind="character"
              width={360}
              height={560}
              rotationDeg={-3}
            />
          </div>

          {/* Price tag nameplate */}
          <div className="absolute bottom-4 right-4 z-20 bg-[#E8212B] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-6 py-3">
            <div className="font-price text-[24px] text-[#FFE500] leading-tight">
              SHAMIM BHAI - ৳৯৯ ONLY
            </div>
            <div className="font-pixel text-[15px] text-white mt-0.5">
              PLEASE ORDER HERE
            </div>
          </div>

          {/* 3rd and final microcopy stamp */}
          <div className="absolute top-6 left-2 z-20">
            <FlyerStamp
              text="EXTRA SPICY OPINION"
              variant="oval"
              bgColor="#E040C8"
              textColor="#FFFFFF"
              rotation={-8}
            />
          </div>
        </div>
      </div>

      {/* Bottom Control Strip */}
      <div className="relative z-20 flex items-center justify-between bg-[#111111] text-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-6 py-3">
        <div className="font-pixel text-[15px] tracking-wide">
          ENTER / SPACE: START · 1 / 2 / 3: NUDGE · A: ASSETS · M: MUTE · ESC: BACK
        </div>
        <div className="font-pixel text-[15px] text-[#FFE500] font-bold">
          SINCE 1998 · PURE ADDA
        </div>
      </div>
    </div>
  );
};
