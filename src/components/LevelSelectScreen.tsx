import React from 'react';
import { LEVELS, TOPIC_MAP } from '../game/topics';
import { LanguageMode, ProgressMap } from '../game/types';
import { soundEngine } from '../utils/sound';
import { FlyerStamp } from './FlyerStamp';
import { Starburst } from './Starburst';

interface LevelSelectScreenProps {
  progress: ProgressMap;
  lang: LanguageMode;
  onSelectLevel: (levelId: number) => void;
  onBack: () => void;
  onToggleLang: () => void;
}

export const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({
  progress,
  lang,
  onSelectLevel,
  onBack,
  onToggleLang,
}) => {
  const completedCount = LEVELS.filter((l) => progress[l.id]?.completed).length;

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col justify-between px-12 py-8 gap-6">
      {/* Top Header */}
      <div className="relative z-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <h1 className="font-comic text-[48px] comic-shadow leading-none">
            PICK TODAY&apos;S ADDA
          </h1>
          <div className="bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-5 py-2 font-price text-[24px] tabular-nums">
            {completedCount}/{LEVELS.length} CLEARED
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onToggleLang();
            }}
            className="flyer-btn bg-[#FFE500] text-[#111111] font-pixel text-[15px] font-bold px-6 py-3"
          >
            LANG: {lang.toUpperCase()}
          </button>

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
        </div>
      </div>

      {/* 5-Level Flyer Grid (strict 24px gutters, 3px borders, 6px shadows) */}
      <div className="relative z-20 grid grid-cols-3 gap-6 my-auto">
        {LEVELS.map((lvl) => {
          const startNode = TOPIC_MAP[lvl.startTopicId];
          const targetNode = TOPIC_MAP[lvl.targetTopicId];
          const lvlProg = progress[lvl.id];
          const isCompleted = Boolean(lvlProg?.completed);

          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClack();
                onSelectLevel(lvl.id);
              }}
              className="flyer-btn relative text-left bg-white p-6 flex flex-col justify-between min-h-[340px]"
            >
              {/* Completed SOLD OUT Stamp */}
              {isCompleted && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                  <div className="bg-[#E8212B] text-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-7 py-2 font-price text-[48px] tracking-wider -rotate-12">
                    SOLD OUT
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="bg-[#111111] text-[#FFE500] font-pixel text-[15px] font-bold px-3 py-1">
                    LEVEL {lvl.id} · {lvl.badgeText}
                  </span>
                  <span className="bg-[#FFE500] text-[#111111] font-pixel text-[15px] font-bold px-3 py-1 border-[3px] border-[#111111] tabular-nums">
                    MIN {lvl.expectedShortestPath} HOPS
                  </span>
                </div>

                <h2 className="font-comic text-[48px] text-[#111111] leading-none mt-2">
                  {lvl.title}
                </h2>
                <div className="font-bangla font-extrabold text-[24px] text-[#E8212B] mt-2 leading-snug">
                  {lvl.titleBn}
                </div>
              </div>

              {/* Start -> Target Route Box (3 colors max: yellow/black/red) */}
              <div className="mt-4 bg-[#FFE500] border-[3px] border-[#111111] p-4">
                <div className="flex items-center justify-between gap-2 text-[24px] font-bangla font-extrabold text-[#111111]">
                  <span className="truncate">
                    {lang === 'en' ? startNode.en : startNode.bn}
                  </span>
                  <span className="text-[#E8212B] shrink-0">--&gt;</span>
                  <span className="truncate text-[#E8212B]">
                    {lang === 'en' ? targetNode.en : targetNode.bn}
                  </span>
                </div>
                {lang === 'both' && (
                  <div className="flex items-center justify-between gap-2 text-[15px] font-pixel font-bold mt-1 text-[#111111]">
                    <span className="truncate">{startNode.en}</span>
                    <span className="shrink-0">--&gt;</span>
                    <span className="truncate">{targetNode.en}</span>
                  </div>
                )}
              </div>

              {/* Best score footer */}
              <div className="mt-4 flex items-center justify-between font-pixel text-[15px] font-bold">
                <span className="text-[#111111] tabular-nums">
                  {isCompleted
                    ? `BEST: ${lvlProg.bestScore}`
                    : 'UNCLAIMED SPECIAL'}
                </span>
                <span className="text-[#E8212B]">START &gt;</span>
              </div>
            </button>
          );
        })}

        {/* 6th Grid Card: Stall Notice with the single decorative starburst on this screen */}
        <div className="flyer-card relative bg-[#FFE500] p-6 flex flex-col justify-between min-h-[340px]">
          <div className="absolute -top-6 -right-4 pointer-events-none z-10">
            <Starburst
              width={116}
              height={116}
              seed={1998}
              points={24}
              fillColor="#FFFFFF"
              outlinePx={3}
            >
              <span className="font-price text-[15px] text-[#E8212B]">
                FAIR!
              </span>
            </Starburst>
          </div>

          <div>
            <FlyerStamp
              text="STALL NOTICE"
              variant="oval"
              bgColor="#FFFFFF"
              rotation={-2}
            />
            <h3 className="font-comic text-[48px] text-[#E8212B] mt-4 leading-none">
              SAME SEED, FAIR STEER!
            </h3>
            <p className="font-bangla font-semibold text-[24px] text-[#111111] mt-3 leading-snug">
              পছন্দের টপিকে চরিত্রের দিকে ঘোরানো সহজ।
            </p>
          </div>

          <div className="bg-white border-[3px] border-[#111111] px-4 py-3 font-pixel text-[15px] font-bold text-[#111111]">
            SHAMIM: IDEAS · KABIR: CRICKET · RAHIM: BTV · DULAL: FOOD
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-20 flex items-center justify-between bg-[#111111] text-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-6 py-3 font-pixel text-[15px]">
        <span>SELECT ANY TABLE TO BEGIN · ESC: TITLE</span>
        <span className="text-[#FFE500]">5 HAND-CRAFTED ROUNDS</span>
      </div>
    </div>
  );
};
