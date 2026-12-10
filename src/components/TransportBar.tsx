import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Subtitles,
  Maximize,
  Minimize,
  Mic,
  MicOff,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import {
  formatTimecode,
  getFrameNumber,
  SCENES,
  SceneDefinition,
  TOTAL_FRAMES,
  VIDEO_DURATION,
} from '../video/timeline';

interface TransportBarProps {
  time: number;
  activeScene: SceneDefinition;
  isPlaying: boolean;
  isMuted: boolean;
  voiceEnabled: boolean;
  showCaptions: boolean;
  isFullscreen: boolean;
  onTogglePlay: () => void;
  onRestart: () => void;
  onSeek: (seconds: number) => void;
  onStep: (deltaSeconds: number) => void;
  onToggleMute: () => void;
  onToggleVoice: () => void;
  onToggleCaptions: () => void;
  onToggleFullscreen: () => void;
}

export const TransportBar: React.FC<TransportBarProps> = ({
  time,
  activeScene,
  isPlaying,
  isMuted,
  voiceEnabled,
  showCaptions,
  isFullscreen,
  onTogglePlay,
  onRestart,
  onSeek,
  onStep,
  onToggleMute,
  onToggleVoice,
  onToggleCaptions,
  onToggleFullscreen,
}) => {
  const progressPct = (time / VIDEO_DURATION) * 100;
  const frameNum = getFrameNumber(time);

  return (
    <div className="w-full bg-[#141A24] border border-[#243042] rounded-sm px-4 sm:px-5 py-3.5">
      {/* Timeline Scrubber with Scene Markers */}
      <div className="relative mb-3">
        <div className="relative h-2 w-full bg-[#080C12] border border-[#243042] rounded-sm overflow-hidden">
          {/* Active Cobalt-to-Cyan Fill */}
          <div
            className="h-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]"
            style={{ width: `${progressPct}%` }}
          />
          {/* Scene Boundary Ticks */}
          {SCENES.slice(1).map((scene) => (
            <div
              key={scene.id}
              className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#080C12]"
              style={{ left: `${(scene.start / VIDEO_DURATION) * 100}%` }}
            />
          ))}
        </div>

        {/* Native accessible range slider */}
        <input
          type="range"
          min={0}
          max={VIDEO_DURATION}
          step={1 / 30}
          value={time}
          aria-label="Timeline scrubber"
          onChange={(e) => onSeek(Number.parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      {/* Controls Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        {/* Left: Playback Transport */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => onStep(-2)}
            aria-label="Back 2 seconds"
            className="inline-flex items-center justify-center w-9 h-9 bg-[#080C12] hover:bg-[#1A2230] border border-[#243042] text-[#DCE3EC] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onStep(2)}
            aria-label="Forward 2 seconds"
            className="inline-flex items-center justify-center w-9 h-9 bg-[#080C12] hover:bg-[#1A2230] border border-[#243042] text-[#DCE3EC] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart from beginning"
            className="inline-flex items-center justify-center w-9 h-9 bg-[#080C12] hover:bg-[#1A2230] border border-[#243042] text-[#DCE3EC] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Timecode & Frame Counter */}
          <div className="ml-1 sm:ml-1.5 pl-2 sm:pl-2.5 border-l border-[#243042] flex items-center gap-2.5 font-mono text-[11px] sm:text-xs tabular-nums whitespace-nowrap shrink-0">
            <span className="sm:hidden text-[#DCE3EC] font-medium">
              {formatTimecode(time, false)} <span className="text-[#64748B]">/</span> 01:30
            </span>
            <span className="hidden sm:inline text-[#DCE3EC] font-medium">
              {formatTimecode(time)} <span className="text-[#64748B]">/</span> 01:30:00
            </span>
            <span className="hidden lg:inline text-[#8C9BB0]">
              F{String(frameNum).padStart(4, '0')}/{TOTAL_FRAMES}
            </span>
          </div>
        </div>

        {/* Center: Current Scene Label (truncates cleanly without pushing right controls) */}
        <div className="hidden xl:flex items-center gap-2 min-w-0 px-2 font-mono text-xs text-[#8C9BB0]">
          <span className="text-[#06B6D4] font-semibold shrink-0">SCENE {activeScene.code}</span>
          <span aria-hidden="true" className="shrink-0">·</span>
          <span className="text-[#DCE3EC] truncate">{activeScene.shortLabel}</span>
        </div>

        {/* Right: Audio, Voiceover, Captions, Fullscreen */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio and pulse' : 'Mute audio'}
            aria-pressed={!isMuted}
            className={`inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-mono rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              !isMuted
                ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                : 'bg-[#080C12] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#06B6D4]" />}
            <span>{isMuted ? 'Sound Off' : '110 BPM'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleVoice}
            aria-label={voiceEnabled ? 'Disable voiceover narration' : 'Enable voiceover narration'}
            aria-pressed={voiceEnabled}
            className={`inline-flex items-center justify-center gap-1.5 h-9 px-2.5 text-xs font-mono rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              voiceEnabled && !isMuted
                ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                : 'bg-[#080C12] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
            }`}
          >
            {voiceEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            <span>VO</span>
          </button>

          <button
            type="button"
            onClick={onToggleCaptions}
            aria-label={showCaptions ? 'Hide captions' : 'Show captions'}
            aria-pressed={showCaptions}
            className={`inline-flex items-center justify-center gap-1.5 h-9 px-2.5 text-xs font-mono rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showCaptions
                ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                : 'bg-[#080C12] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
            }`}
          >
            <Subtitles className="w-4 h-4" />
            <span>CC</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="inline-flex items-center justify-center w-9 h-9 bg-[#080C12] hover:bg-[#1A2230] border border-[#243042] text-[#DCE3EC] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
