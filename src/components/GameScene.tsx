import React, { memo } from 'react';
import { CHARACTERS } from '../game/characters';
import { isPetTopic } from '../game/engine';
import { LEVELS, TOPIC_MAP } from '../game/topics';
import { GameState, LanguageMode } from '../game/types';
import { AssetMap } from '../hooks/useAssets';
import { soundEngine } from '../utils/sound';
import { CalloutBox } from './CalloutBox';
import { Starburst } from './Starburst';
import { StickerImage } from './StickerImage';

interface GameSceneProps {
  gameState: GameState;
  assets: AssetMap;
  resolveSlotWithFallback: (
    primaryId: string,
    fallbackId?: string
  ) => { resolved: { src: string | null }; usedSlotId: string };
  lang: LanguageMode;
  isMuted: boolean;
  onNudge: (optionIndex: number) => void;
  onTogglePause: () => void;
  onRestart: () => void;
  onBackToLevels: () => void;
  onOpenAssets: () => void;
  onToggleMute: () => void;
  onToggleLang: () => void;
}

const PET_LABELS: Record<string, string> = {
  shamim: 'IDEAS',
  kabir: 'CRICKET',
  rahim: 'BTV',
  dulal: 'FOOD',
};

const MemoStarburst = memo(Starburst);
const MemoStickerImage = memo(StickerImage);

export const GameScene: React.FC<GameSceneProps> = ({
  gameState,
  assets,
  resolveSlotWithFallback,
  lang,
  isMuted,
  onNudge,
  onTogglePause,
  onRestart,
  onBackToLevels,
  onOpenAssets,
  onToggleMute,
  onToggleLang,
}) => {
  const level = LEVELS.find((l) => l.id === gameState.levelId) ?? LEVELS[0];
  const currentTopic = TOPIC_MAP[gameState.currentTopicId];
  const targetTopic = TOPIC_MAP[gameState.targetTopicId];
  const activeSpeaker = CHARACTERS[gameState.currentSpeakerIdx];

  const teaRatio = Math.max(
    0,
    Math.min(1, gameState.teaSeconds / gameState.maxTeaSeconds)
  );
  const teaPct = Math.round(teaRatio * 100);
  const teaDisplaySec = Math.ceil(gameState.teaSeconds);
  const driftPct = Math.min(
    100,
    Math.round((gameState.driftElapsed / gameState.driftInterval) * 100)
  );
  const cooldownPct =
    gameState.nudgeCooldown > 0
      ? Math.round((gameState.nudgeCooldown / gameState.maxNudgeCooldown) * 100)
      : 0;

  const isPaused = gameState.status === 'paused';
  const showFeedback =
    gameState.lastNudgeFeedback &&
    Date.now() - gameState.lastNudgeFeedback.timestamp < 2400;

  // Tail aligned horizontally above the 4 character columns
  const speakerTailLeftPx = [150, 480, 810, 1140][gameState.currentSpeakerIdx] ?? 480;

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col justify-between px-12 py-8 gap-6">
      {/* Outer 12% margin edge stickers only (middle 60% stays completely calm) */}
      <div className="absolute -left-16 top-[290px] pointer-events-none z-10">
        <MemoStickerImage
          slotId="prop_kettle"
          src={assets.prop_kettle?.src ?? null}
          alt="Tea Kettle"
          kind="prop"
          width={185}
          height={155}
          rotationDeg={-10}
        />
      </div>
      <div className="absolute -right-14 bottom-[190px] pointer-events-none z-10">
        <MemoStickerImage
          slotId="prop_singara"
          src={assets.prop_singara?.src ?? null}
          alt="Singara Plate"
          kind="prop"
          width={165}
          height={140}
          rotationDeg={-6}
        />
      </div>

      {/* TOP HUD BAR: 24px gutters, 3px outlines, 6px shadows */}
      <div className="relative z-30 flex items-stretch justify-between gap-6">
        {/* Top-Left: TODAY'S SPECIAL (Highlight = Yellow + Black + Red urgency badge) */}
        <div className="flyer-card bg-[#FFE500] px-5 py-3 w-[384px] shrink-0 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="bg-[#E8212B] text-white font-pixel text-[15px] font-bold px-2.5 py-0.5 border-[3px] border-[#111111]">
              SPECIAL · LVL {level.id}
            </span>
            <span className="font-pixel text-[15px] font-bold text-[#111111] uppercase">
              {targetTopic.cluster}
            </span>
          </div>
          <div className="mt-1">
            {lang !== 'en' && (
              <div className="font-bangla font-extrabold text-[24px] text-[#111111] leading-snug truncate">
                {targetTopic.bn}
              </div>
            )}
            {lang !== 'bn' && (
              <div className="font-pixel text-[15px] font-bold text-[#E8212B] leading-tight truncate">
                {targetTopic.en}
              </div>
            )}
          </div>
        </div>

        {/* Top-Center: TOPIC TRAIL (Calm white panel, black ink, red active chip) */}
        <div className="flyer-card bg-white px-5 py-3 flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4">
            <span className="font-pixel text-[15px] font-bold text-[#111111]">
              TRAIL ({gameState.trail.length - 1} HOPS · MIN {level.expectedShortestPath})
            </span>
            <span className="font-pixel text-[15px] font-bold text-[#111111]">
              NOW: {currentTopic.cluster.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pt-1">
            {gameState.trail.slice(-5).map((tid, idx, arr) => {
              const node = TOPIC_MAP[tid];
              const isCurrent = idx === arr.length - 1;
              return (
                <React.Fragment key={`${tid}-${idx}`}>
                  <div
                    className={`shrink-0 border-[3px] border-[#111111] px-3 py-1 font-bangla font-bold text-[24px] leading-none ${
                      isCurrent
                        ? 'bg-[#E8212B] text-white'
                        : 'bg-[#FFFFFF] text-[#111111]'
                    }`}
                  >
                    {lang === 'en' ? node.en : node.bn}
                  </div>
                  {idx < arr.length - 1 && (
                    <span className="font-pixel text-[15px] font-bold text-[#111111] shrink-0">
                      --&gt;
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Top-Right: Compact Utility Controls (3x2 strict 8px grid) */}
        <div className="grid grid-cols-3 gap-3 shrink-0 w-[440px]">
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onToggleLang();
            }}
            className="flyer-btn bg-[#FFE500] text-[#111111] font-pixel text-[15px] font-bold px-3 py-2"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onToggleMute();
            }}
            className="flyer-btn bg-white text-[#111111] font-pixel text-[15px] font-bold px-3 py-2"
          >
            {isMuted ? 'MUTE' : 'SFX [M]'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onTogglePause();
            }}
            className="flyer-btn bg-[#FFE500] text-[#111111] font-pixel text-[15px] font-bold px-3 py-2"
          >
            {isPaused ? 'PLAY' : 'PAUSE'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onOpenAssets();
            }}
            className="flyer-btn bg-white text-[#111111] font-pixel text-[15px] font-bold px-3 py-2"
          >
            ASSETS
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onRestart();
            }}
            className="flyer-btn bg-white text-[#E8212B] font-pixel text-[15px] font-bold px-3 py-2"
          >
            RESET [R]
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onBackToLevels();
            }}
            className="flyer-btn bg-[#111111] text-[#FFE500] font-pixel text-[15px] font-bold px-3 py-2"
          >
            ESC
          </button>
        </div>
      </div>

      {/* MIDDLE AREA: Speech Bubble HERO (left 1340px) + Tea Cup Callouts (right 440px) */}
      <div className="relative z-20 flex-1 flex items-stretch justify-between gap-6">
        {/* Left Main Playfield */}
        <div className="relative flex-1 flex flex-col justify-between gap-6">
          {/* HERO FOCAL POINT: Halftone Comic Speech Bubble */}
          <div className="relative w-full max-w-[1260px] mx-auto">
            <div className="relative bg-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-8 py-6 overflow-hidden">
              {/* Halftone strictly reserved for the speech bubble */}
              <div className="absolute right-0 top-0 bottom-0 w-24 halftone-bubble pointer-events-none" />

              {/* Bubble Header */}
              <div className="flex items-center justify-between gap-6 mb-3">
                <div className="flex items-center gap-4">
                  <span className="bg-[#111111] text-[#FFE500] font-price text-[24px] px-4 py-1 leading-none">
                    {activeSpeaker.name}
                  </span>
                  <span className="bg-[#FFE500] border-[3px] border-[#111111] font-bangla font-bold text-[24px] px-3 py-0.5 text-[#111111] leading-none">
                    {currentTopic.bn}
                  </span>
                  <span className="font-pixel text-[15px] font-bold text-[#111111]">
                    [{currentTopic.en}]
                  </span>
                </div>

                {/* 4-second drift progress bar */}
                <div className="flex items-center gap-3 shrink-0 bg-white pr-2">
                  <span className="font-pixel text-[15px] font-bold text-[#111111]">
                    DRIFT
                  </span>
                  <div className="w-32 h-5 bg-[#FFFFFF] border-[3px] border-[#111111] overflow-hidden">
                    <div
                      className="h-full bg-[#FFE500]"
                      style={{
                        width: '100%',
                        transform: `scaleX(${driftPct / 100})`,
                        transformOrigin: 'left center',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Speech Text (Calm high contrast, large readable Bangla body >=20px) */}
              <div className="relative z-10 min-h-[96px] flex flex-col justify-center pr-12">
                {lang !== 'en' && (
                  <p className="font-bangla font-extrabold text-[40px] leading-tight text-[#111111] m-0">
                    “{gameState.currentLine.bn}”
                  </p>
                )}
                {lang !== 'bn' && (
                  <p
                    className={`font-pixel font-bold m-0 ${
                      lang === 'en'
                        ? 'text-[24px] text-[#111111]'
                        : 'text-[15px] text-[#111111] mt-2'
                    }`}
                  >
                    {gameState.currentLine.en}
                  </p>
                )}
              </div>
            </div>

            {/* Speech Bubble Pointer Triangle pointing to active speaker */}
            <div
              className="relative h-7 transition-transform duration-200"
              style={{
                transform: `translateX(${speakerTailLeftPx}px)`,
              }}
            >
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-t-[26px] border-t-[#111111]" />
              <div className="w-0 h-0 border-l-[13px] border-l-transparent border-r-[13px] border-r-transparent border-t-[20px] border-t-white -mt-[28px] ml-[5px]" />
            </div>
          </div>

          {/* 4 CHARACTERS IN A ROW (Only active speaker animates; others stay still) */}
          <div className="grid grid-cols-4 gap-6 items-end px-2">
            {CHARACTERS.map((char, idx) => {
              const isSpeaker = idx === gameState.currentSpeakerIdx;
              const isAnnoyed =
                isSpeaker && gameState.speakerAnimMood === 'annoyed';
              const isTalking =
                isSpeaker && gameState.speakerAnimMood === 'talking';

              const primaryAssetId = isAnnoyed
                ? char.annoyedAssetId
                : isTalking
                  ? char.talkAssetId
                  : char.assetId;

              const { resolved, usedSlotId } = resolveSlotWithFallback(
                primaryAssetId,
                char.assetId
              );

              // Rule 8: only one attention-grabbing animation at a time
              const animClass = isAnnoyed
                ? 'anim-char-annoyed'
                : isTalking
                  ? 'anim-char-talk'
                  : '';

              const hasFeedbackForChar =
                showFeedback &&
                gameState.lastNudgeFeedback?.speakerId === char.id;

              return (
                <div
                  key={char.id}
                  className="relative flex flex-col items-center justify-end"
                >
                  {/* Dedicated Nudge Feedback Banner above speaker */}
                  <div className="h-10 flex items-center justify-center mb-1 z-30">
                    {hasFeedbackForChar && (
                      <div
                        className={`anim-sticker-pop border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-4 py-1 font-price text-[24px] leading-none ${
                          gameState.lastNudgeFeedback?.type === 'ignored'
                            ? 'bg-[#E8212B] text-white'
                            : 'bg-[#FFE500] text-[#111111]'
                        }`}
                      >
                        {gameState.lastNudgeFeedback?.type === 'ignored'
                          ? 'IGNORED!'
                          : 'NUDGED! +3'}
                      </div>
                    )}
                  </div>

                  {/* Character on Yellow Starburst */}
                  <div
                    className="relative flex items-end justify-center h-[310px] w-full transition-transform duration-150"
                    style={{
                      transform: isSpeaker ? 'scale(1.04)' : 'scale(0.96)',
                    }}
                  >
                    <div className="absolute bottom-0 flex items-center justify-center pointer-events-none">
                      <MemoStarburst
                        width={296}
                        height={286}
                        seed={char.seedOffset}
                        points={26}
                        fillColor="#FFE500"
                        outlinePx={3}
                      />
                    </div>

                    <div className="relative z-10">
                      <MemoStickerImage
                        slotId={usedSlotId}
                        src={resolved.src}
                        alt={char.name}
                        kind="character"
                        width={205}
                        height={300}
                        rotationDeg={idx % 2 === 0 ? -2 : 2}
                        animClassName={animClass}
                      />
                    </div>
                  </div>

                  {/* Unified Price-Tag Nameplate + Mood Status Tag (3 colors max, 3px border) */}
                  <div
                    className={`relative z-20 mt-2 border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-3 py-2 text-center w-full ${
                      isSpeaker
                        ? 'bg-[#FFE500] text-[#111111]'
                        : 'bg-white text-[#111111]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`font-pixel text-[15px] font-bold px-2 py-0.5 border-[3px] border-[#111111] whitespace-nowrap ${
                          isAnnoyed
                            ? 'bg-[#E8212B] text-white'
                            : isSpeaker
                              ? 'bg-[#111111] text-[#FFE500]'
                              : 'bg-[#FFE500] text-[#111111]'
                        }`}
                      >
                        {isAnnoyed ? 'ANNOYED' : char.moodSticker}
                      </span>
                      <span className="font-pixel text-[15px] font-bold text-[#111111] whitespace-nowrap">
                        {PET_LABELS[char.id]}
                      </span>
                    </div>
                    <div className="font-comic text-[24px] tracking-wide leading-tight whitespace-nowrap text-[#111111]">
                      {char.priceTag}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Hero Tea Cup + Reference B Callouts (max 1 extra starburst) */}
        <div className="relative w-[440px] shrink-0 flex flex-col items-center justify-between py-2">
          {/* Geometric SVG Leader Lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
            viewBox="0 0 440 600"
          >
            <line x1="110" y1="115" x2="185" y2="235" stroke="#111111" strokeWidth="3" />
            <circle cx="185" cy="235" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />

            <line x1="330" y1="115" x2="255" y2="235" stroke="#111111" strokeWidth="3" />
            <circle cx="255" cy="235" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />

            <line x1="220" y1="455" x2="220" y2="375" stroke="#111111" strokeWidth="3" />
            <circle cx="220" cy="375" r="5" fill="#E040C8" stroke="#111111" strokeWidth="3" />
          </svg>

          {/* Top Callout Pair (24px gutter) */}
          <div className="relative z-30 w-full grid grid-cols-2 gap-6">
            <CalloutBox
              title="HEAT"
              value={`${teaPct}%`}
              sublabel={teaPct > 35 ? 'গরম চা' : 'ঠান্ডা হচ্ছে!'}
            />
            <CalloutBox
              title="SIPS LEFT"
              value={`${teaDisplaySec}s`}
              sublabel={`মোট ${gameState.maxTeaSeconds} সেকেন্ড`}
            />
          </div>

          {/* Hero Tea Cup + Subtle Steam + Single Cup Starburst */}
          <div className="relative z-10 flex flex-col items-center my-auto">
            <div
              className="relative h-16 w-28 flex items-end justify-center gap-4 pointer-events-none -mb-4"
              style={{ opacity: Math.max(0.08, teaRatio) }}
            >
              <div className="w-2 h-10 bg-white border-[3px] border-[#111111] anim-steam-a" />
              {teaRatio > 0.35 && (
                <div
                  className="w-2 h-12 bg-white border-[3px] border-[#111111] anim-steam-b"
                  style={{ animationDelay: '0.6s' }}
                />
              )}
            </div>

            <MemoStarburst
              width={230}
              height={210}
              seed={808}
              points={24}
              fillColor={teaRatio < 0.25 ? '#E8212B' : '#FFE500'}
              outlinePx={3}
              className="mb-[-185px]"
            />

            <MemoStickerImage
              slotId="prop_cup"
              src={assets.prop_cup?.src ?? null}
              alt="Hero Tea Cup"
              kind="prop"
              width={175}
              height={175}
              rotationDeg={4}
            />
          </div>

          {/* Bottom Callout: CHAI KOTHA? */}
          <div className="relative z-30 w-full">
            <CalloutBox
              title="CHAI KOTHA?"
              value={lang === 'en' ? currentTopic.en : currentTopic.bn}
              sublabel={lang === 'both' ? currentTopic.en : currentTopic.cluster.toUpperCase()}
            />
          </div>
        </div>
      </div>

      {/* BOTTOM EDGE: Nudge Interjection Buttons + Shared 6s Cooldown Bar (24px gutters) */}
      <div className="relative z-30 bg-[#111111] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-4 flex items-stretch justify-between gap-6">
        <div className="bg-[#FFE500] border-[3px] border-[#111111] px-4 py-2 shrink-0 flex flex-col justify-center">
          <div className="font-price text-[24px] text-[#111111] leading-none">
            NUDGE
          </div>
          <div className="font-pixel text-[15px] text-[#E8212B] font-bold mt-1">
            -5s TEA EACH
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 flex-1">
          {gameState.nudgeOptions.map((opt, idx) => {
            const disabled =
              gameState.nudgeCooldown > 0 || gameState.status !== 'playing';
            const petMatches = isPetTopic(activeSpeaker, opt.topicId);
            const isTarget = opt.topicId === gameState.targetTopicId;

            return (
              <button
                key={`${opt.topicId}-${idx}`}
                type="button"
                disabled={disabled}
                onClick={() => {
                  soundEngine.unlock();
                  onNudge(idx);
                }}
                className={`flyer-btn px-4 py-2.5 text-left flex flex-col justify-between ${
                  isTarget
                    ? 'bg-[#FFE500] text-[#111111]'
                    : 'bg-white text-[#111111]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-[15px] font-bold text-[#111111]">
                    [{idx + 1}] {opt.interjectionEn}
                  </span>
                  <span
                    className={`font-pixel text-[15px] font-bold px-2 py-0.5 border-[3px] border-[#111111] ${
                      isTarget
                        ? 'bg-[#E8212B] text-white'
                        : petMatches
                          ? 'bg-[#FFE500] text-[#111111]'
                          : 'bg-[#111111] text-white'
                    }`}
                  >
                    {isTarget
                      ? 'TARGET!'
                      : petMatches
                        ? 'PET x2'
                        : 'RISKY'}
                  </span>
                </div>

                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <span className="font-bangla font-extrabold text-[24px] text-[#111111] truncate leading-snug">
                    --&gt; {lang === 'en' ? opt.topicEn : opt.topicBn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Shared 6s Cooldown Pixel Progress Bar */}
        <div className="w-[270px] shrink-0 bg-white border-[3px] border-[#111111] px-4 py-2 flex flex-col justify-between">
          <div className="flex items-center justify-between font-pixel text-[15px] font-bold tabular-nums">
            <span>COOLDOWN</span>
            <span className={gameState.nudgeCooldown > 0 ? 'text-[#E8212B]' : 'text-[#111111]'}>
              {gameState.nudgeCooldown > 0
                ? `${gameState.nudgeCooldown.toFixed(1)}s`
                : 'READY!'}
            </span>
          </div>
          <div className="w-full h-5 bg-white border-[3px] border-[#111111] overflow-hidden mt-1">
            <div
              className="h-full"
              style={{
                backgroundColor:
                  gameState.nudgeCooldown > 0 ? '#E8212B' : '#FFE500',
                width: '100%',
                transform: `scaleX(${
                  gameState.nudgeCooldown > 0 ? cooldownPct / 100 : 1
                })`,
                transformOrigin: 'left center',
              }}
            />
          </div>
        </div>
      </div>

      {/* PAUSE MODAL OVERLAY */}
      {isPaused && (
        <div className="absolute inset-0 z-50 bg-[#111111]/75 flex items-center justify-center">
          <div className="bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-10 w-[560px] text-center">
            <div className="inline-block bg-[#E8212B] text-white font-pixel text-[15px] font-bold px-4 py-1 border-[3px] border-[#111111] mb-4">
              CHAI BREAK
            </div>
            <h2 className="font-comic text-[40px] comic-shadow-red mb-2">
              ADDA PAUSED
            </h2>
            <p className="font-bangla font-bold text-[24px] text-[#111111] mb-8">
              চা ঠান্ডা হওয়া আপাতত বন্ধ আছে।
            </p>
            <div className="flex flex-col gap-6">
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClack();
                  onTogglePause();
                }}
                className="flyer-btn bg-[#E8212B] text-white font-pixel text-[15px] font-bold py-4"
              >
                RESUME [SPACE]
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClack();
                  onRestart();
                }}
                className="flyer-btn bg-white text-[#111111] font-pixel text-[15px] font-bold py-4"
              >
                RESTART LEVEL [R]
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClack();
                  onBackToLevels();
                }}
                className="flyer-btn bg-[#111111] text-[#FFE500] font-pixel text-[15px] font-bold py-4"
              >
                LEVEL SELECT [ESC]
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
