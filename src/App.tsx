import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AssetLoaderScreen } from './components/AssetLoaderScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FlyerStamp } from './components/FlyerStamp';
import { GameScene } from './components/GameScene';
import { HowToScreen } from './components/HowToScreen';
import { LevelSelectScreen } from './components/LevelSelectScreen';
import { ResultScreen } from './components/ResultScreen';
import { Starburst } from './components/Starburst';
import { TitleScreen } from './components/TitleScreen';
import {
  applyNudge,
  calculateScore,
  createInitialGameState,
  tickGameState,
} from './game/engine';
import { validateTopicGraph } from './game/topics';
import { GameState, LanguageMode, ProgressMap, ScreenId } from './game/types';
import { useAssets } from './hooks/useAssets';
import { soundEngine } from './utils/sound';
import {
  loadLanguage,
  loadMuted,
  loadProgress,
  saveLanguage,
  saveLevelWin,
  saveMuted,
} from './utils/storage';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;

function getBodyDatasetState(
  screen: ScreenId,
  gameStatus: GameState['status']
): string {
  if (screen === 'game') {
    if (gameStatus === 'paused') return 'paused';
    return 'playing';
  }
  if (screen === 'result') return 'gameover';
  return screen;
}

function AppContent() {
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
  }));

  const [graphError, setGraphError] = useState<string | null>(null);
  const [screen, setScreen] = useState<ScreenId>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'game';
      }
    }
    return 'title';
  });
  const [prevScreenBeforeAssets, setPrevScreenBeforeAssets] =
    useState<ScreenId>('title');

  const [gameState, setGameState] = useState<GameState>(() =>
    createInitialGameState(1)
  );
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const m = loadMuted();
    soundEngine.setMuted(m);
    return m;
  });
  const [lang, setLang] = useState<LanguageMode>(() => loadLanguage());

  const {
    assets,
    uploadAsset,
    clearAssets,
    resolveSlotWithFallback,
    coreFilledCount,
    coreTotalCount,
  } = useAssets();

  // Startup BFS graph validation
  useEffect(() => {
    const res = validateTopicGraph();
    if (!res.valid) {
      const msg = res.errors.join(' | ');
      console.error('ADDA Topic Graph Validation Failed:', msg);
      setGraphError(msg);
    }
  }, []);

  // Resize listener for 1920x1080 stage scaling + <1000px laptop check
  useEffect(() => {
    const onResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Sync body dataset state for accessibility/testing
  useEffect(() => {
    document.body.dataset.state = getBodyDatasetState(screen, gameState.status);
  }, [screen, gameState.status]);

  const startLevel = useCallback((levelId: number) => {
    const fresh = createInitialGameState(levelId);
    setGameState(fresh);
    setScreen('game');
  }, []);

  const handleNudge = useCallback((optionIndex: number) => {
    setGameState((prev) => {
      if (prev.status !== 'playing' || prev.nudgeCooldown > 0) return prev;
      const next = applyNudge(prev, optionIndex, Date.now());
      if (next.lastNudgeFeedback?.type === 'ignored') {
        soundEngine.playNudgeIgnore();
      } else if (next.lastNudgeFeedback?.type === 'accepted') {
        soundEngine.playNudgeAccept();
      }
      return next;
    });
  }, []);

  const handleTogglePause = useCallback(() => {
    setGameState((prev) => {
      if (prev.status === 'playing') {
        return { ...prev, status: 'paused' };
      }
      if (prev.status === 'paused') {
        return { ...prev, status: 'playing' };
      }
      return prev;
    });
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      saveMuted(next);
      return next;
    });
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => {
      const next: LanguageMode =
        prev === 'both' ? 'bn' : prev === 'bn' ? 'en' : 'both';
      saveLanguage(next);
      return next;
    });
  }, []);

  const handleOpenAssets = useCallback(() => {
    if (screen === 'assets') {
      setScreen(prevScreenBeforeAssets);
    } else {
      setGameState((prev) =>
        prev.status === 'playing' ? { ...prev, status: 'paused' } : prev
      );
      setPrevScreenBeforeAssets(screen);
      setScreen('assets');
    }
  }, [screen, prevScreenBeforeAssets]);

  // 60fps requestAnimationFrame simulation loop
  const prevTopicRef = useRef<string>(gameState.currentTopicId);
  useEffect(() => {
    if (screen !== 'game' || gameState.status !== 'playing') {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      setGameState((prev) => {
        if (prev.status !== 'playing') return prev;
        return tickGameState(prev, dt);
      });

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [screen, gameState.status]);

  // Transition to Result screen + sound + save win progress when game ends
  useEffect(() => {
    if (screen !== 'game') return;

    if (gameState.currentTopicId !== prevTopicRef.current) {
      prevTopicRef.current = gameState.currentTopicId;
      if (gameState.status === 'playing') {
        soundEngine.playDrift();
      }
    }

    if (gameState.status === 'won') {
      soundEngine.playWin();
      const score = calculateScore(gameState.teaSeconds);
      const updated = saveLevelWin(
        gameState.levelId,
        score,
        Math.round(gameState.teaSeconds)
      );
      setProgress(updated);
      setScreen('result');
    } else if (gameState.status === 'lost') {
      soundEngine.playLose();
      setScreen('result');
    }
  }, [screen, gameState.status, gameState.currentTopicId, gameState.levelId, gameState.teaSeconds]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (viewport.width < 1000) return;

      const key = e.key;
      const lower = key.toLowerCase();

      if (lower === 'm') {
        e.preventDefault();
        soundEngine.unlock();
        soundEngine.playClack();
        handleToggleMute();
        return;
      }

      if (lower === 'a') {
        e.preventDefault();
        soundEngine.unlock();
        soundEngine.playClack();
        handleOpenAssets();
        return;
      }

      if (key === 'Escape') {
        e.preventDefault();
        soundEngine.unlock();
        soundEngine.playClack();
        if (screen === 'assets') {
          setScreen(prevScreenBeforeAssets);
        } else if (screen === 'game') {
          setScreen('levels');
        } else if (screen === 'result') {
          setScreen('title');
        } else if (screen === 'howto' || screen === 'levels') {
          setScreen('title');
        }
        return;
      }

      if (lower === 'r') {
        if (screen === 'game' || screen === 'result') {
          e.preventDefault();
          soundEngine.unlock();
          soundEngine.playClack();
          startLevel(gameState.levelId);
        }
        return;
      }

      if (screen === 'title') {
        if (key === 'Enter' || key === ' ') {
          e.preventDefault();
          soundEngine.unlock();
          soundEngine.playClack();
          setScreen('levels');
        }
        return;
      }

      if (screen === 'howto') {
        if (key === 'Enter') {
          e.preventDefault();
          soundEngine.unlock();
          soundEngine.playClack();
          setScreen('levels');
        }
        return;
      }

      if (screen === 'game') {
        if (key === ' ') {
          e.preventDefault();
          soundEngine.unlock();
          soundEngine.playClack();
          handleTogglePause();
          return;
        }
        if (key === '1' || key === '2' || key === '3') {
          e.preventDefault();
          soundEngine.unlock();
          handleNudge(Number(key) - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    viewport.width,
    screen,
    prevScreenBeforeAssets,
    gameState.levelId,
    handleToggleMute,
    handleOpenAssets,
    handleTogglePause,
    handleNudge,
    startLevel,
  ]);

  // Laptop-only check (<1000px)
  if (viewport.width < 1000) {
    return (
      <div className="w-screen h-screen polka-bg flex items-center justify-center p-6 overflow-hidden">
        <div className="relative bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-8 max-w-md text-center">
          <div className="absolute -top-9 -right-7 pointer-events-none">
            <Starburst width={110} height={110} seed={555} points={24} outlinePx={3}>
              <span className="font-price text-[15px] text-[#E8212B]">1920x1080</span>
            </Starburst>
          </div>
          <FlyerStamp
            text="DESKTOP ONLY"
            variant="oval"
            bgColor="#E8212B"
            textColor="#FFFFFF"
            rotation={-4}
            className="mb-4"
          />
          <h1 className="font-comic text-[48px] comic-shadow-red leading-none mb-4">
            OPEN ON A LAPTOP
          </h1>
          <p className="font-bangla font-bold text-[22px] text-[#111111] bg-white border-[3px] border-[#111111] p-4 mb-4">
            আড্ডা জমবে বড় স্ক্রিনে! অনুগ্রহ করে ল্যাপটপ বা ডেস্কটপ থেকে খুলুন।
          </p>
          <p className="font-pixel text-[15px] text-[#111111]">
            Minimum width 1000px required (current: {viewport.width}px).
          </p>
        </div>
      </div>
    );
  }

  const scale = Math.min(
    viewport.width / STAGE_WIDTH,
    viewport.height / STAGE_HEIGHT
  );

  return (
    <div className="relative w-screen h-screen polka-bg flex items-center justify-center overflow-hidden">
      {/* Subtle Paper-Grain Tileable feTurbulence Noise Overlay */}
      <div
        className="pointer-events-none fixed inset-0 w-full h-full z-50 paper-grain-overlay"
        aria-hidden="true"
      />

      {/* Fixed 1920x1080 Scaled Stage */}
      <main
        className="relative shrink-0 polka-bg overflow-hidden"
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {graphError && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-50 bg-[#E8212B] text-white border-4 border-[#111111] px-5 py-2 font-pixel text-xs">
            GRAPH VALIDATOR ERROR: {graphError}
          </div>
        )}

        {screen === 'title' && (
          <TitleScreen
            assets={assets}
            coreFilledCount={coreFilledCount}
            coreTotalCount={coreTotalCount}
            isMuted={isMuted}
            onPlay={() => setScreen('levels')}
            onHowTo={() => setScreen('howto')}
            onAssets={handleOpenAssets}
            onToggleMute={handleToggleMute}
          />
        )}

        {screen === 'howto' && (
          <HowToScreen
            assets={assets}
            onBack={() => setScreen('title')}
            onPlay={() => setScreen('levels')}
          />
        )}

        {screen === 'levels' && (
          <LevelSelectScreen
            progress={progress}
            lang={lang}
            onSelectLevel={startLevel}
            onBack={() => setScreen('title')}
            onToggleLang={handleToggleLang}
          />
        )}

        {screen === 'game' && (
          <GameScene
            gameState={gameState}
            assets={assets}
            resolveSlotWithFallback={resolveSlotWithFallback}
            lang={lang}
            isMuted={isMuted}
            onNudge={handleNudge}
            onTogglePause={handleTogglePause}
            onRestart={() => startLevel(gameState.levelId)}
            onBackToLevels={() => setScreen('levels')}
            onOpenAssets={handleOpenAssets}
            onToggleMute={handleToggleMute}
            onToggleLang={handleToggleLang}
          />
        )}

        {screen === 'result' && (
          <ResultScreen
            gameState={gameState}
            assets={assets}
            lang={lang}
            onNextLevel={startLevel}
            onRetry={() => startLevel(gameState.levelId)}
            onLevels={() => setScreen('levels')}
            onTitle={() => setScreen('title')}
          />
        )}

        {screen === 'assets' && (
          <AssetLoaderScreen
            assets={assets}
            coreFilledCount={coreFilledCount}
            coreTotalCount={coreTotalCount}
            onUpload={uploadAsset}
            onClearAll={clearAssets}
            onBack={() => setScreen(prevScreenBeforeAssets)}
          />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
