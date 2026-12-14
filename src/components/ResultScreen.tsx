import React from 'react';
import { calculateScore } from '../game/engine';
import { LEVELS, TOPIC_MAP } from '../game/topics';
import { GameState, LanguageMode } from '../game/types';
import { AssetMap } from '../hooks/useAssets';
import { soundEngine } from '../utils/sound';
import { FlyerStamp } from './FlyerStamp';
import { Starburst } from './Starburst';
import { StickerImage } from './StickerImage';

interface ResultScreenProps {
  gameState: GameState;
  assets: AssetMap;
  lang: LanguageMode;
  onNextLevel: (nextLevelId: number) => void;
  onRetry: () => void;
  onLevels: () => void;
  onTitle: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  gameState,
  assets,
  lang,
  onNextLevel,
  onRetry,
  onLevels,
  onTitle,
}) => {
  const isWin = gameState.status === 'won';
  const remainingSec = Math.round(gameState.teaSeconds);
  const score = isWin ? calculateScore(gameState.teaSeconds) : 0;
  const level = LEVELS.find((l) => l.id === gameState.levelId) ?? LEVELS[0];
  const hasNextLevel = LEVELS.some((l) => l.id === level.id + 1);
  const targetTopic = TOPIC_MAP[gameState.targetTopicId];

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center px-12 py-8">
      {/* Outer 12% margin sticker only */}
      <div className="absolute -left-10 bottom-12 pointer-events-none">
        <StickerImage
          slotId="prop_cup"
          src={assets.prop_cup?.src ?? null}
          alt="Tea Cup"
          kind="prop"
          width={220}
          height={220}
          rotationDeg={-8}
        />
      </div>

      {/* Main Flyer Receipt Card (Focal Point, 3px outline, 6px shadow, 24px gutters) */}
      <div className="relative z-20 w-[1040px] bg-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-10">
        {/* Single Starburst Stamp */}
        <div className="absolute -top-12 -right-10 pointer-events-none">
          <Starburst
            width={180}
            height={180}
            seed={isWin ? 777 : 333}
            points={26}
            fillColor={isWin ? '#FFE500' : '#E8212B'}
            outlinePx={3}
          >
            <span
              className={`font-price text-[24px] leading-tight ${
                isWin ? 'text-[#E8212B]' : 'text-white'
              }`}
            >
              {isWin ? 'HOT\nCHAI!' : 'COLD\nCHAI!'}
            </span>
          </Starburst>
        </div>

        {/* Receipt Header */}
        <div className="border-b-[3px] border-dashed border-[#111111] pb-6 mb-6">
          <div className="flex items-center gap-6 mb-3">
            <span className="bg-[#111111] text-[#FFE500] font-pixel text-[15px] font-bold px-4 py-1">
              CASH MEMO · LEVEL {level.id}
            </span>
            {isWin && (
              <FlyerStamp
                text="VOTED BEST ADDA"
                variant="oval"
                bgColor="#FFE500"
                rotation={-3}
              />
            )}
          </div>
          <h1 className="font-comic text-[48px] comic-shadow-red leading-none">
            {isWin ? 'SPECIAL SERVED!' : 'TEA WENT COLD!'}
          </h1>
          <div className="font-bangla font-extrabold text-[24px] text-[#111111] mt-2">
            {isWin
              ? 'গরম গরম চায়ের সাথেই আসল আড্ডা জমে গেছে!'
              : 'চা একদম বরফ হয়ে গেল—আবার চেষ্টা করো!'}
          </div>
        </div>

        {/* Price-Tag Score & Metrics (24px gutters) */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          <div className="col-span-2 bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-5">
            <div className="font-pixel text-[15px] text-[#111111] font-bold">
              TOTAL BILL SCORE
            </div>
            <div className="font-price text-[48px] text-[#E8212B] leading-none mt-2 tabular-nums">
              {score}
            </div>
            <div className="font-pixel text-[15px] text-[#111111] mt-2">
              {isWin
                ? `${remainingSec}s TEA LEFT x 10 PTS`
                : '0s TEA LEFT · NO BILL'}
            </div>
          </div>

          <div className="bg-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-5 flex flex-col justify-between">
            <div className="font-pixel text-[15px] font-bold text-[#111111]">
              TARGET
            </div>
            <div className="font-bangla font-extrabold text-[24px] text-[#E8212B] leading-snug">
              {targetTopic.bn}
            </div>
            <div className="font-pixel text-[15px] text-[#111111]">
              {targetTopic.en}
            </div>
          </div>

          <div className="bg-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-5 flex flex-col justify-between tabular-nums">
            <div className="font-pixel text-[15px] font-bold text-[#111111]">
              SUMMARY
            </div>
            <div className="font-price text-[24px] text-[#111111]">
              {gameState.trail.length - 1} HOPS
            </div>
            <div className="font-pixel text-[15px] text-[#E8212B] font-bold">
              {gameState.nudgesUsed} NUDGES
            </div>
          </div>
        </div>

        {/* Trail Recap */}
        <div className="bg-[#FFE500] border-[3px] border-[#111111] p-5 mb-8">
          <div className="font-pixel text-[15px] font-bold mb-3 text-[#111111]">
            CONVERSATION RECEIPT TRAIL:
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {gameState.trail.map((tid, idx) => {
              const node = TOPIC_MAP[tid];
              const isGoal = tid === gameState.targetTopicId;
              return (
                <React.Fragment key={`${tid}-${idx}`}>
                  <span
                    className={`border-[3px] border-[#111111] px-3 py-1 font-bangla font-bold text-[24px] leading-none ${
                      isGoal
                        ? 'bg-[#E8212B] text-white'
                        : 'bg-white text-[#111111]'
                    }`}
                  >
                    {lang === 'en' ? node.en : node.bn}
                  </span>
                  {idx < gameState.trail.length - 1 && (
                    <span className="font-pixel text-[15px] font-bold">
                      --&gt;
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Action Buttons (24px gutters) */}
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            {isWin && hasNextLevel && (
              <button
                type="button"
                data-start="true"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClack();
                  onNextLevel(level.id + 1);
                }}
                className="flyer-btn bg-[#FFE500] text-[#111111] font-price text-[24px] px-8 py-4"
              >
                NEXT LEVEL
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClack();
                onRetry();
              }}
              className="flyer-btn bg-[#E8212B] text-white font-pixel text-[15px] font-bold px-8 py-5"
            >
              PLAY AGAIN [R]
            </button>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClack();
                onLevels();
              }}
              className="flyer-btn bg-white text-[#111111] font-pixel text-[15px] font-bold px-6 py-5"
            >
              ALL LEVELS
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClack();
                onTitle();
              }}
              className="flyer-btn bg-[#111111] text-[#FFE500] font-pixel text-[15px] font-bold px-6 py-5"
            >
              TITLE [ESC]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
