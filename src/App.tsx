import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { SlidersHorizontal, Play } from 'lucide-react';
import { VideoStage } from './components/VideoStage';
import { TransportBar } from './components/TransportBar';
import { HardwareConfigurator } from './components/HardwareConfigurator';
import { TrackingPortal } from './components/TrackingPortal';
import { TeardownLab } from './components/TeardownLab';
import { DocsPortal } from './components/DocsPortal';
import { DeadboltMark } from './components/DeadboltMark';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ForensicFooter } from './components/ForensicFooter';
import { ForensicAudioEngine } from './video/audioEngine';
import type { SealRecord } from './data/seals';
import {
  AppViewMode,
  clamp,
  findTriggeredFoley,
  formatTimecode,
  getSceneAtTime,
  parseInitialPlayerState,
  SCENES,
  VIDEO_DURATION,
} from './video/timeline';

const NAV_ITEMS: readonly { id: AppViewMode; label: string; shortLabel: string }[] = [
  { id: 'walkthrough', label: 'v2 Video', shortLabel: 'Video' },
  { id: 'teardowns', label: 'Teardowns', shortLabel: 'Teardowns' },
  { id: 'configurator', label: 'Configurator', shortLabel: 'Configure' },
  { id: 'tracker', label: 'Track Seal', shortLabel: 'Track' },
  { id: 'docs', label: 'Docs', shortLabel: 'Docs' },
] as const;

export default function App() {
  const initial = parseInitialPlayerState(typeof window !== 'undefined' ? window.location.search : '');

  const [activeView, setActiveView] = useState<AppViewMode>(initial.view);
  const [customSealRecords, setCustomSealRecords] = useState<SealRecord[]>([]);
  const [selectedSealCode, setSelectedSealCode] = useState<string | null>(initial.sealCode);
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [selectedDocChapter, setSelectedDocChapter] = useState<string | null>(initial.docChapter);

  const [time, setTime] = useState<number>(initial.time);
  const [isPlaying, setIsPlaying] = useState<boolean>(
    initial.view === 'walkthrough' ? initial.isPlaying : false,
  );
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [showCaptions, setShowCaptions] = useState<boolean>(initial.showCaptions);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stageShellRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<ForensicAudioEngine | null>(null);
  const timeRef = useRef<number>(initial.time);
  const prevSceneIdRef = useRef<string>(getSceneAtTime(initial.time).id);

  // Initialize audio engine once
  useEffect(() => {
    const engine = new ForensicAudioEngine();
    audioRef.current = engine;
    return () => {
      engine.dispose();
      audioRef.current = null;
    };
  }, []);

  // Sync audio playback state with view/play/mute/voice settings
  useEffect(() => {
    const engine = audioRef.current;
    if (!engine) return;
    engine.setMuted(isMuted || activeView !== 'walkthrough');
    engine.setVoiceEnabled(voiceEnabled);

    if (activeView === 'walkthrough' && isPlaying && !isMuted) {
      engine.startPulse();
      engine.speakScene(getSceneAtTime(timeRef.current));
    } else {
      engine.stopPulse();
      if (!isPlaying || activeView !== 'walkthrough') {
        engine.stopVoiceover();
      }
    }
  }, [activeView, isPlaying, isMuted, voiceEnabled]);

  // Frame-accurate playback clock (only active in Walkthrough mode)
  useEffect(() => {
    if (activeView !== 'walkthrough' || !isPlaying) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;

      const prevT = timeRef.current;
      const nextT = prevT + dt;

      if (nextT >= VIDEO_DURATION) {
        timeRef.current = VIDEO_DURATION;
        setTime(VIDEO_DURATION);
        setIsPlaying(false);
        audioRef.current?.stopPulse();
        return;
      }

      const foley = findTriggeredFoley(prevT, nextT);
      if (foley) {
        audioRef.current?.triggerFoley(foley.kind);
      }

      const nextScene = getSceneAtTime(nextT);
      if (nextScene.id !== prevSceneIdRef.current) {
        prevSceneIdRef.current = nextScene.id;
        audioRef.current?.speakScene(nextScene);
      }

      timeRef.current = nextT;
      setTime(nextT);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeView, isPlaying]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleSwitchView = useCallback((nextView: AppViewMode) => {
    setActiveView(nextView);
    if (nextView !== 'walkthrough') {
      setIsPlaying(false);
    }
  }, []);

  const handleCreateSealRecord = useCallback((record: SealRecord) => {
    setCustomSealRecords((prev) => [record, ...prev]);
  }, []);

  const handleInspectSeal = useCallback((sealCode: string) => {
    setSelectedSealCode(sealCode);
    setActiveView('tracker');
    setIsPlaying(false);
  }, []);

  const handleConfigureModel = useCallback((modelId: string) => {
    setSelectedModelId(modelId);
    setActiveView('configurator');
    setIsPlaying(false);
  }, []);

  const handleOpenDoc = useCallback((docId: string) => {
    setSelectedDocChapter(docId);
    setActiveView('docs');
    setIsPlaying(false);
  }, []);

  const handleOpenAuMatrix = useCallback(() => {
    setSelectedDocChapter('au-banking');
    setActiveView('docs');
    setIsPlaying(false);
  }, []);

  const handleSeek = useCallback(
    (seconds: number) => {
      const clamped = clamp(seconds, 0, VIDEO_DURATION);
      timeRef.current = clamped;
      setTime(clamped);
      const scene = getSceneAtTime(clamped);
      prevSceneIdRef.current = scene.id;
      audioRef.current?.resetSpokenScene();
      if (activeView === 'walkthrough' && !isMuted && isPlaying) {
        audioRef.current?.speakScene(scene, true);
      }
    },
    [activeView, isMuted, isPlaying],
  );

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && timeRef.current >= VIDEO_DURATION - 0.05) {
        timeRef.current = 0;
        setTime(0);
        prevSceneIdRef.current = SCENES[0].id;
        audioRef.current?.resetSpokenScene();
      }
      return !prev;
    });
  }, []);

  const handleRestart = useCallback(() => {
    timeRef.current = 0;
    setTime(0);
    prevSceneIdRef.current = SCENES[0].id;
    audioRef.current?.resetSpokenScene();
    setActiveView('walkthrough');
    setIsPlaying(true);
    if (!isMuted) {
      audioRef.current?.speakScene(SCENES[0], true);
    }
  }, [isMuted]);

  const handleStep = useCallback(
    (delta: number) => {
      handleSeek(timeRef.current + delta);
    },
    [handleSeek],
  );

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const handleToggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => !prev);
  }, []);

  const handleToggleCaptions = useCallback(() => {
    setShowCaptions((prev) => !prev);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    const el = stageShellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  // Keyboard shortcuts when watching the walkthrough video
  useEffect(() => {
    if (activeView !== 'walkthrough') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStep(2);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStep(-2);
      } else if (e.key.toLowerCase() === 'm') {
        handleToggleMute();
      } else if (e.key.toLowerCase() === 'c') {
        handleToggleCaptions();
      } else if (e.key.toLowerCase() === 'f') {
        handleToggleFullscreen();
      } else if (e.key >= '1' && e.key <= '5') {
        const idx = Number.parseInt(e.key, 10) - 1;
        if (SCENES[idx]) {
          handleSeek(SCENES[idx].start);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeView,
    handleSeek,
    handleStep,
    handleToggleCaptions,
    handleToggleFullscreen,
    handleToggleMute,
    handleTogglePlay,
  ]);

  const activeScene = getSceneAtTime(time);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#05080D] text-[#DCE3EC] flex flex-col">
        {/* Top Bar: Strict 3-Zone Contract with Shared-Element Sliding Deadbolt Indicator */}
        <header className="w-full border-b border-[#1E293B] bg-[#080C12] px-3 sm:px-8 shrink-0">
          <div className="h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
            {/* Zone 1: V2-C Sliding Deadbolt Pin Mark + Brand Wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleSwitchView('walkthrough');
              }}
              className="group inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0"
            >
              <DeadboltMark
                size={30}
                boltProgress={1}
                housingProgress={1}
                className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-display font-bold uppercase text-xl sm:text-2xl tracking-[0.04em] sm:tracking-[0.05em] text-[#DCE3EC] leading-none">
                DEADBOLT TECH<span className="text-[#3B82F6]">.</span>
              </span>
            </a>

            {/* Zone 2: Desktop Single-Line Navigation Links with Sliding Cobalt-to-Cyan Deadbolt Bar */}
            <nav
              aria-label="Primary sections"
              className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSwitchView(item.id)}
                    className={`relative py-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active ? 'text-[#DCE3EC]' : 'text-[#8C9BB0] hover:text-[#DCE3EC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="deadbolt-nav-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: 1 Primary Action */}
            <div className="flex items-center shrink-0">
              {activeView === 'configurator' ? (
                <button
                  type="button"
                  onClick={() => handleSwitchView('walkthrough')}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-mono font-semibold bg-[#2563EB] hover:bg-[#3B82F6] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Watch v2 Video</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSwitchView('configurator')}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-mono font-semibold bg-[#2563EB] hover:bg-[#3B82F6] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Configure</span>
                  <span className="hidden sm:inline">Hardware</span>
                </button>
              )}
            </div>
          </div>

          {/* Compact Mobile Nav Strip (zero horizontal clip at 390px, total header <11% viewport height) */}
          <nav
            aria-label="Mobile sections"
            className="md:hidden border-t border-[#1E293B]/80 flex items-center justify-between gap-1 py-1.5 text-[11px] font-mono"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchView(item.id)}
                  className={`relative px-1.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-[#DCE3EC] font-semibold' : 'text-[#8C9BB0]'
                  }`}
                >
                  <span>{item.shortLabel}</span>
                  {active && (
                    <motion.span
                      layoutId="deadbolt-mobile-nav-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Active View Body (instant non-blocking mount wrapped in ErrorBoundary) */}
        <ErrorBoundary key={activeView}>
          {activeView === 'walkthrough' && (
            <motion.main
              key="walkthrough"
              id="top"
              ref={stageShellRef}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col justify-center gap-2.5"
            >
              {/* 16:9 Cinema Frame Container */}
              <div className="w-full flex items-center justify-center">
                <div className="w-full max-w-[1100px] xl:max-w-[min(1160px,calc((100vh-250px)*16/9))]">
                  <VideoStage
                    time={time}
                    isPlaying={isPlaying}
                    onSeek={handleSeek}
                    onTogglePlay={handleTogglePlay}
                  />
                </div>
              </div>

              {/* Dedicated Cinema Voiceover Bar + Transport + 5-Scene Strip */}
              <div className="w-full max-w-[1100px] xl:max-w-[min(1160px,calc((100vh-250px)*16/9))] mx-auto flex flex-col gap-2.5">
                {showCaptions && (
                  <div
                    data-testid="caption-overlay"
                    className="w-full bg-[#0C111A] border border-[#243042] px-4 sm:px-6 py-2.5 flex items-baseline gap-3"
                  >
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#06B6D4] uppercase shrink-0">
                      VO · {activeScene.code}
                    </span>
                    <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#DCE3EC]">
                      {activeScene.voiceover}
                    </p>
                  </div>
                )}

                <TransportBar
                  time={time}
                  activeScene={activeScene}
                  isPlaying={isPlaying}
                  isMuted={isMuted}
                  voiceEnabled={voiceEnabled}
                  showCaptions={showCaptions}
                  isFullscreen={isFullscreen}
                  onTogglePlay={handleTogglePlay}
                  onRestart={handleRestart}
                  onSeek={handleSeek}
                  onStep={handleStep}
                  onToggleMute={handleToggleMute}
                  onToggleVoice={handleToggleVoice}
                  onToggleCaptions={handleToggleCaptions}
                  onToggleFullscreen={handleToggleFullscreen}
                />

                {/* Compact Storyboard Chapter Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {SCENES.map((scene) => {
                    const isCurrent = scene.id === activeScene.id;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => handleSeek(scene.start)}
                        className={`text-left px-3 py-2 border transition-colors cursor-pointer chamfer-sm ${
                          isCurrent
                            ? 'bg-[#141A24] border-[#3B82F6] text-[#DCE3EC]'
                            : 'bg-[#080C12] border-[#1E293B] text-[#8C9BB0] hover:border-[#334155] hover:text-[#DCE3EC]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                          <span className={isCurrent ? 'text-[#06B6D4] font-semibold' : 'text-[#64748B]'}>
                            SCENE {scene.code}
                          </span>
                          <span>
                            {formatTimecode(scene.start, false)}–{formatTimecode(scene.end, false)}
                          </span>
                        </div>
                        <div className="mt-0.5 font-sans text-xs font-medium truncate">
                          {scene.shortLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.main>
          )}

          {activeView === 'teardowns' && (
            <motion.main
              key="teardowns"
              id="top"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 bg-[#080C12] forensic-grid"
            >
              <TeardownLab
                onConfigureModel={handleConfigureModel}
                onOpenDoc={handleOpenDoc}
                onCreateSealRecord={handleCreateSealRecord}
                onInspectSeal={handleInspectSeal}
              />
            </motion.main>
          )}

          {activeView === 'configurator' && (
            <motion.main
              key="configurator"
              id="top"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 bg-[#080C12] forensic-grid"
            >
              <HardwareConfigurator
                initialModelId={selectedModelId}
                onCreateSealRecord={handleCreateSealRecord}
                onInspectSeal={handleInspectSeal}
              />
            </motion.main>
          )}

          {activeView === 'tracker' && (
            <motion.main
              key="tracker"
              id="top"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 bg-[#080C12] forensic-grid"
            >
              <TrackingPortal
                customRecords={customSealRecords}
                initialSealCode={selectedSealCode}
              />
            </motion.main>
          )}

          {activeView === 'docs' && (
            <motion.main
              key="docs"
              id="top"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 bg-[#080C12] forensic-grid"
            >
              <DocsPortal
                initialChapterId={selectedDocChapter}
                onNavigateView={handleSwitchView}
              />
            </motion.main>
          )}
        </ErrorBoundary>

        <ForensicFooter
          onNavigateView={handleSwitchView}
          onOpenAuMatrix={handleOpenAuMatrix}
        />
      </div>
    </MotionConfig>
  );
}
