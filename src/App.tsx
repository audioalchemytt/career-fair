import React, { useState, useEffect, useRef, useCallback } from 'react';
import { LEVELS } from './data/levels';
import { CAREER_PATHS } from './data/careerPaths';
import { LevelDefinition, PlayerState, InputState, CareerPath, EnemyObject, ChestObject, BushObject, ShrineObject } from './types/game';
import { updatePhysics } from './game/PhysicsEngine';
import { ThreeGameCanvas } from './game/ThreeGameCanvas';
import { TouchControls } from './components/TouchControls';
import { HUD } from './components/HUD';
import { CareerModal } from './components/CareerModal';
import { CareerCodex } from './components/CareerCodex';
import { LevelSelectModal } from './components/LevelSelectModal';
import { GamePauseModal } from './components/GamePauseModal';
import { UpgradeModal } from './components/UpgradeModal';
import { MusicPlayer } from './components/MusicPlayer';
import { audioEngine } from './utils/audio';
import confetti from 'canvas-confetti';
import { Sparkles, Trophy, Play } from 'lucide-react';

export function App() {
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);
  const [unlockedLevelMax, setUnlockedLevelMax] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [gameStarted, setGameStarted] = useState<boolean>(false);

  // Modals
  const [activeCareerModal, setActiveCareerModal] = useState<CareerPath | null>(null);
  const [showCodex, setShowCodex] = useState<boolean>(false);
  const [showLevelSelect, setShowLevelSelect] = useState<boolean>(false);
  const [showUpgrades, setShowUpgrades] = useState<boolean>(false);
  const [levelVictory, setLevelVictory] = useState<boolean>(false);

  const currentLevel: LevelDefinition = LEVELS[currentLevelIndex];

  // Dynamic Level RPG Objects State
  const [enemies, setEnemies] = useState<EnemyObject[]>(currentLevel.enemies || []);
  const [chests, setChests] = useState<ChestObject[]>(currentLevel.chests || []);
  const [bushes, setBushes] = useState<BushObject[]>(currentLevel.bushes || []);
  const [shrines, setShrines] = useState<ShrineObject[]>(currentLevel.shrines || []);

  // Player State
  const [player, setPlayer] = useState<PlayerState>({
    x: currentLevel.playerStart.x,
    y: currentLevel.playerStart.y,
    vx: 0,
    vy: 0,
    width: 32,
    height: 32,
    facing: 'down',
    animState: 'idle',
    animFrame: 0,
    hearts: 3,
    maxHearts: 3,
    health: 3,
    maxHealth: 3,
    rupees: 0,
    xp: 0,
    speedLevel: 1,
    attackRangeLevel: 1,
    dashLevel: 1,
    isAttacking: false,
    attackTimer: 0,
    attackCooldown: 0,
    isDashing: false,
    dashTimer: 0,
    dashCooldown: 0,
    invincibleTimer: 0,
    collectedGemIds: [],
    openedChestIds: [],
    destroyedBushIds: [],
    defeatedEnemyIds: []
  });

  // Input State Ref for fast game loop access
  const inputRef = useRef<InputState>({
    left: false,
    right: false,
    up: false,
    down: false,
    attack: false,
    dash: false,
    interact: false
  });

  // Reset level state
  const initLevel = useCallback((lvl: LevelDefinition) => {
    setPlayer((prev) => ({
      ...prev,
      x: lvl.playerStart.x,
      y: lvl.playerStart.y,
      vx: 0,
      vy: 0,
      hearts: 3,
      invincibleTimer: 0
    }));
    setEnemies(JSON.parse(JSON.stringify(lvl.enemies || [])));
    setChests(JSON.parse(JSON.stringify(lvl.chests || [])));
    setBushes(JSON.parse(JSON.stringify(lvl.bushes || [])));
    setShrines(JSON.parse(JSON.stringify(lvl.shrines || [])));
    setLevelVictory(false);
  }, []);

  const handleSelectLevel = (lvl: LevelDefinition) => {
    const idx = LEVELS.findIndex((l) => l.id === lvl.id);
    if (idx !== -1) {
      setCurrentLevelIndex(idx);
      initLevel(LEVELS[idx]);
      setShowLevelSelect(false);
      setIsPaused(false);
    }
  };

  // Keyboard Event Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      if (!gameStarted) setGameStarted(true);
      audioEngine.startMusic();

      switch (e.code) {
        case 'KeyA':
        case 'ArrowLeft':
          inputRef.current.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          inputRef.current.right = true;
          break;
        case 'KeyW':
        case 'ArrowUp':
          inputRef.current.up = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          inputRef.current.down = true;
          break;
        case 'Space':
        case 'KeyJ':
        case 'KeyZ':
          inputRef.current.attack = true;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
        case 'KeyK':
        case 'KeyX':
          inputRef.current.dash = true;
          break;
        case 'KeyP':
        case 'Escape':
          setIsPaused((p) => !p);
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyA':
        case 'ArrowLeft':
          inputRef.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          inputRef.current.right = false;
          break;
        case 'KeyW':
        case 'ArrowUp':
          inputRef.current.up = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          inputRef.current.down = false;
          break;
        case 'Space':
        case 'KeyJ':
        case 'KeyZ':
          inputRef.current.attack = false;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
        case 'KeyK':
        case 'KeyX':
          inputRef.current.dash = false;
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameStarted]);

  // Main Zelda RPG Physics Loop
  useEffect(() => {
    if (isPaused || activeCareerModal || showCodex || showLevelSelect || showUpgrades || levelVictory || !gameStarted) {
      return;
    }

    let animationFrameId: number;

    const gameLoop = () => {
      setPlayer((prevPlayer) => {
        const res = updatePhysics(
          prevPlayer,
          inputRef.current,
          currentLevel.walls,
          bushes,
          chests,
          enemies,
          currentLevel.gems,
          shrines,
          currentLevel.exitPortal,
          1
        );

        // Update local object arrays
        setBushes(res.bushes);
        setChests(res.chests);
        setEnemies(res.enemies);

        // Handle Career Gem Collection
        if (res.collectedGems.length > 0) {
          const gemId = res.collectedGems[0];
          const gemLoc = currentLevel.gems.find((g) => g.id === gemId);
          if (gemLoc && CAREER_PATHS[gemLoc.careerId]) {
            audioEngine.playGemCollect();
            setActiveCareerModal(CAREER_PATHS[gemLoc.careerId]);
          }

          return {
            ...res.player,
            collectedGemIds: [...res.player.collectedGemIds, ...res.collectedGems],
            xp: res.player.xp + 100
          };
        }

        // Handle Shrine Consultation
        if (res.interactedShrine) {
          if (CAREER_PATHS[res.interactedShrine.careerId]) {
            audioEngine.playGemCollect();
            setActiveCareerModal(CAREER_PATHS[res.interactedShrine.careerId]);
          }
        }

        // Handle Level Exit Portal Reached
        if (res.reachedExit && !levelVictory) {
          audioEngine.playVictory();
          setLevelVictory(true);
          confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });

          // Unlock next level
          if (currentLevel.id >= unlockedLevelMax) {
            setUnlockedLevelMax(currentLevel.id + 1);
          }
        }

        // Check for Game Over (Hearts = 0)
        if (res.player.hearts <= 0) {
          audioEngine.playMeow();
          return {
            ...res.player,
            x: currentLevel.playerStart.x,
            y: currentLevel.playerStart.y,
            hearts: res.player.maxHearts,
            invincibleTimer: 60
          };
        }

        return res.player;
      });

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [
    isPaused,
    activeCareerModal,
    showCodex,
    showLevelSelect,
    showUpgrades,
    levelVictory,
    gameStarted,
    currentLevel,
    unlockedLevelMax,
    bushes,
    chests,
    enemies,
    shrines
  ]);

  // Touch Handlers
  const handleTouchStart = (key: keyof InputState) => {
    if (!gameStarted) setGameStarted(true);
    audioEngine.startMusic();
    inputRef.current[key] = true;
  };

  const handleTouchEnd = (key: keyof InputState) => {
    inputRef.current[key] = false;
  };

  const handleToggleMute = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleCareerModalClose = (xpGained: number) => {
    setActiveCareerModal(null);
    setPlayer((prev) => ({ ...prev, xp: prev.xp + xpGained }));
  };

  const handleNextLevel = () => {
    const nextIdx = currentLevelIndex + 1;
    if (nextIdx < LEVELS.length) {
      setCurrentLevelIndex(nextIdx);
      initLevel(LEVELS[nextIdx]);
    } else {
      setShowLevelSelect(true);
    }
  };

  const handleUpgrade = (stat: 'speed' | 'attackRange' | 'dash' | 'health') => {
    setPlayer((prev) => {
      let cost = 0;
      const next = { ...prev };

      if (stat === 'speed') {
        cost = next.speedLevel * 100;
        if (next.xp >= cost) {
          next.xp -= cost;
          next.speedLevel += 1;
        }
      } else if (stat === 'attackRange') {
        cost = next.attackRangeLevel * 100;
        if (next.xp >= cost) {
          next.xp -= cost;
          next.attackRangeLevel += 1;
        }
      } else if (stat === 'dash') {
        cost = next.dashLevel * 100;
        if (next.xp >= cost) {
          next.xp -= cost;
          next.dashLevel += 1;
        }
      } else if (stat === 'health') {
        cost = next.maxHearts * 100;
        if (next.xp >= cost) {
          next.xp -= cost;
          next.maxHearts += 1;
          next.hearts += 1;
          next.maxHealth += 1;
          next.health += 1;
        }
      }

      if (cost > 0 && next.xp !== prev.xp) {
        audioEngine.playGemCollect(); // Or a specific upgrade sound
      }

      return next;
    });
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#020617] select-none font-sans">
      {/* Three.js Top-Down RPG Canvas Engine */}
      <ThreeGameCanvas
        level={currentLevel}
        player={player}
        enemies={enemies}
        chests={chests}
        bushes={bushes}
        shrines={shrines}
      />

      {/* Start Game Overlay */}
      {!gameStarted && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-6 bg-[#020617]/85 backdrop-blur-md text-white text-center">
          <div className="max-w-lg w-full bg-[#0f172a] border border-slate-800 p-8 rounded-2xl shadow-2xl shadow-slate-950/90 space-y-6 animate-fadeIn relative overflow-hidden">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-3xl shadow-xl">
              🗡️🐱
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">Microsoft Learn RPG Realm</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">Zelda Career Cat</h1>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
              Explore ancient island overworlds and dungeons! Slash bushes with your sword, unlock gilded chests, defeat slimes and goblins, and consult Microsoft Knowledge Shrines.
            </p>
            <button
              onClick={() => {
                setGameStarted(true);
                audioEngine.startMusic();
              }}
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              Begin Zelda Quest
            </button>
          </div>
        </div>
      )}

      {/* Heads-Up Display */}
      {gameStarted && (
        <>
          <HUD
            level={currentLevel}
            player={player}
            collectedCount={player.collectedGemIds.length}
            totalGemsInLevel={currentLevel.gems.length}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onPause={() => setIsPaused(true)}
            onOpenCodex={() => setShowCodex(true)}
            onOpenLevelSelect={() => setShowLevelSelect(true)}
            onOpenUpgrades={() => setShowUpgrades(true)}
          />
          <MusicPlayer />
        </>
      )}

      {/* Mobile Touch Controller Overlay */}
      {gameStarted && (
        <TouchControls
          onInputStart={handleTouchStart}
          onInputEnd={handleTouchEnd}
        />
      )}

      {/* Level Completion Victory Screen */}
      {levelVictory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/80 backdrop-blur-md animate-fadeIn">
          <div className="max-w-md w-full bg-[#0f172a] border border-slate-800 p-6 rounded-2xl shadow-2xl shadow-slate-950/90 text-center text-slate-200 space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">Realm Victory!</span>
              <h2 className="text-xl font-bold text-white mt-1">{currentLevel.title}</h2>
            </div>
            <p className="text-xs text-slate-300">
              You conquered the island dungeon and uncovered tech career pathways!
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => initLevel(currentLevel)}
                className="flex-1 py-3 rounded-xl bg-[#020617] hover:bg-slate-800 border border-slate-800 text-slate-200 font-medium text-xs transition-all"
              >
                Replay Realm
              </button>
              <button
                onClick={handleNextLevel}
                className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg transition-all"
              >
                Next Realm &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showUpgrades && (
        <UpgradeModal
          player={player}
          onUpgrade={handleUpgrade}
          onClose={() => setShowUpgrades(false)}
        />
      )}

      {activeCareerModal && (
        <CareerModal
          career={activeCareerModal}
          onClose={handleCareerModalClose}
        />
      )}

      {showCodex && (
        <CareerCodex
          collectedGemIds={player.collectedGemIds}
          onClose={() => setShowCodex(false)}
          onSelectCareer={(career) => {
            setShowCodex(false);
            setActiveCareerModal(career);
          }}
        />
      )}

      {showLevelSelect && (
        <LevelSelectModal
          currentLevelId={currentLevel.id}
          unlockedLevelMax={unlockedLevelMax}
          onSelectLevel={handleSelectLevel}
          onClose={() => setShowLevelSelect(false)}
        />
      )}

      {isPaused && (
        <GamePauseModal
          onResume={() => setIsPaused(false)}
          onRestart={() => {
            initLevel(currentLevel);
            setIsPaused(false);
          }}
          onOpenLevelSelect={() => {
            setIsPaused(false);
            setShowLevelSelect(true);
          }}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}
    </div>
  );
}

export default App;
