import React from 'react';
import { AssetMap } from '../hooks/useAssets';
import { soundEngine } from '../utils/sound';
import { CalloutBox } from './CalloutBox';
import { FlyerStamp } from './FlyerStamp';
import { StickerImage } from './StickerImage';

interface HowToScreenProps {
  assets: AssetMap;
  onBack: () => void;
  onPlay: () => void;
}

export const HowToScreen: React.FC<HowToScreenProps> = ({
  assets,
  onBack,
  onPlay,
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col justify-between px-12 py-8 gap-6">
      {/* Header */}
      <div className="relative z-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <h1 className="font-comic text-[48px] comic-shadow leading-none">
            HOW TO PLAY ADDA
          </h1>
          <FlyerStamp
            text="CHAI GUIDE"
            variant="hex"
            bgColor="#E040C8"
            textColor="#FFFFFF"
            rotation={2}
          />
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onBack();
            }}
            className="flyer-btn bg-white text-[#111111] font-pixel text-[15px] font-bold px-6 py-3"
          >
            BACK [ESC]
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onPlay();
            }}
            className="flyer-btn bg-[#FFE500] text-[#111111] font-price text-[24px] px-8 py-2.5"
          >
            PLAY NOW
          </button>
        </div>
      </div>

      {/* Annotated Scene Diorama (Reference B Callout Style, calm board, 24px gutters) */}
      <div className="relative flex-1 bg-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] overflow-hidden">
        {/* Geometric SVG Leader Lines Layer */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
          viewBox="0 0 1824 780"
          preserveAspectRatio="none"
        >
          <line x1="395" y1="150" x2="505" y2="175" stroke="#111111" strokeWidth="3" />
          <circle cx="505" cy="175" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />

          <line x1="912" y1="108" x2="912" y2="145" stroke="#111111" strokeWidth="3" />
          <circle cx="912" cy="145" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />

          <line x1="1430" y1="220" x2="1285" y2="270" stroke="#111111" strokeWidth="3" />
          <circle cx="1285" cy="270" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />

          <line x1="395" y1="535" x2="625" y2="495" stroke="#111111" strokeWidth="3" />
          <circle cx="625" cy="495" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />

          <line x1="1430" y1="600" x2="1125" y2="635" stroke="#111111" strokeWidth="3" />
          <circle cx="1125" cy="635" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />
        </svg>

        {/* Central Annotated Mini Mockup of the Stall */}
        <div className="absolute left-[490px] top-[145px] w-[844px] h-[560px] polka-bg border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-6 flex flex-col justify-between z-10">
          {/* Top mock HUD */}
          <div className="flex items-start justify-between gap-6">
            <div className="bg-[#FFE500] border-[3px] border-[#111111] px-4 py-2 shadow-[6px_6px_0_#111111]">
              <div className="font-pixel text-[15px] text-[#E8212B] font-bold">
                TODAY&apos;S SPECIAL
              </div>
              <div className="font-bangla font-extrabold text-[24px] text-[#111111]">
                ১৯৯৭ আইসিসি ট্রফি
              </div>
            </div>

            <div className="bg-white border-[3px] border-[#111111] px-4 py-2 flex items-center gap-3 font-pixel text-[15px] font-bold">
              <span className="bg-[#FFE500] px-2 py-0.5 border-[3px] border-[#111111]">
                CHAI
              </span>
              <span>-&gt;</span>
              <span className="bg-[#FFE500] px-2 py-0.5 border-[3px] border-[#111111]">
                RADIO
              </span>
              <span>-&gt;</span>
              <span className="bg-[#E8212B] text-white px-2 py-0.5 border-[3px] border-[#111111]">
                TARGET
              </span>
            </div>
          </div>

          {/* Middle mock bubble + cup */}
          <div className="flex items-center justify-between gap-6 px-2">
            <div className="bg-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-5 py-3 flex-1">
              <div className="font-bangla font-bold text-[24px] text-[#111111]">
                কানে ট্রানজিস্টর চেপে কমেন্ট্রি শোনার মজা!
              </div>
              <div className="font-pixel text-[15px] text-[#1E6FD9] mt-1">
                Pressing a radio to your ear was pure joy!
              </div>
            </div>

            <div className="relative flex flex-col items-center shrink-0">
              <StickerImage
                slotId="prop_cup"
                src={assets.prop_cup?.src ?? null}
                alt="Tea Cup"
                kind="prop"
                width={140}
                height={140}
                rotationDeg={3}
              />
              <span className="bg-[#E8212B] text-white font-pixel text-[15px] font-bold px-3 py-0.5 border-[3px] border-[#111111] mt-1">
                90s HEAT
              </span>
            </div>
          </div>

          {/* Mock characters (calm, no extra starbursts) */}
          <div className="flex items-end justify-center gap-10">
            <div className="relative flex flex-col items-center">
              <StickerImage
                slotId="char_kabir"
                src={assets.char_kabir?.src ?? null}
                alt="Kabir Chacha"
                kind="character"
                width={125}
                height={155}
                rotationDeg={-2}
              />
              <div className="bg-[#FFE500] border-[3px] border-[#111111] font-pixel text-[15px] font-bold px-3 py-0.5">
                KABIR CHACHA
              </div>
            </div>

            <div className="relative flex flex-col items-center">
              <StickerImage
                slotId="char_dulal"
                src={assets.char_dulal?.src ?? null}
                alt="Dulal Mama"
                kind="character"
                width={125}
                height={155}
                rotationDeg={2}
              />
              <div className="bg-[#FFE500] border-[3px] border-[#111111] font-pixel text-[15px] font-bold px-3 py-0.5">
                DULAL MAMA
              </div>
            </div>
          </div>

          {/* Bottom mock nudges */}
          <div className="flex items-center justify-center gap-6">
            <div className="bg-[#FFE500] border-[3px] border-[#111111] px-4 py-2 font-bangla font-bold text-[24px] shadow-[6px_6px_0_#111111]">
              [1] আর বলিস না!
            </div>
            <div className="bg-white border-[3px] border-[#111111] px-4 py-2 font-bangla font-bold text-[24px] shadow-[6px_6px_0_#111111]">
              [2] তারপর কী হলো?
            </div>
          </div>
        </div>

        {/* 5 Perimeter Callout Boxes (24px clean margin around mock) */}
        <div className="absolute left-6 top-8 w-[370px] z-30">
          <CalloutBox
            title="1. TODAY'S SPECIAL"
            value="TARGET TOPIC"
            sublabel="চা ঠান্ডা হওয়ার আগেই এই টপিকে পৌঁছাতে হবে।"
          />
        </div>

        <div className="absolute left-[690px] top-4 w-[444px] z-30">
          <CalloutBox
            title="2. AUTO-DRIFT EVERY 4 SEC"
            sublabel="পছন্দের টপিক হলে চরিত্রের দিকে ২ গুণ টান থাকে।"
          />
        </div>

        <div className="absolute right-6 top-20 w-[370px] z-30">
          <CalloutBox
            title="3. TEA HEAT (90 SEC)"
            value="SCORE = SECS x 10"
            sublabel="সময় শূন্য হলেই খেলা শেষ!"
          />
        </div>

        <div className="absolute left-6 bottom-10 w-[370px] z-30">
          <CalloutBox
            title="4. PET TOPICS & RESIST"
            sublabel="অপছন্দের টপিকে খোঁচা দিলে ৪০% উপেক্ষা হতে পারে!"
          />
        </div>

        <div className="absolute right-6 bottom-10 w-[370px] z-30">
          <CalloutBox
            title="5. NUDGE [1 / 2 / 3]"
            value="-5s TEA · 6s COOLDOWN"
            sublabel="পরের টপিকে +৩ ওজন যোগ হয়।"
          />
        </div>
      </div>

      {/* Bottom Tips */}
      <div className="relative z-20 flex items-center justify-between bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-6 py-3 gap-6">
        <div className="font-bangla font-bold text-[24px] text-[#111111]">
          টিপস: যে চরিত্রের পছন্দের টপিক, তাকে সেই দিকে খোঁচা দিলে কথা সহজে ঘোরে!
        </div>
        <div className="font-pixel text-[15px] text-[#E8212B] font-bold shrink-0">
          SPACE: PAUSE · R: RESTART · M: MUTE
        </div>
      </div>
    </div>
  );
};
