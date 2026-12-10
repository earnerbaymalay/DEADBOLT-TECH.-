import React, { useEffect, useRef, useState } from 'react';
import {
  computeStageScale,
  getSceneAtTime,
  STAGE_HEIGHT,
  STAGE_WIDTH,
} from '../video/timeline';
import { Scene1BrandReveal } from './scenes/Scene1BrandReveal';
import { Scene2ModelB } from './scenes/Scene2ModelB';
import { Scene3AstryxApp } from './scenes/Scene3AstryxApp';
import { Scene4AssetsPack } from './scenes/Scene4AssetsPack';
import { Scene5CloudflareFinale } from './scenes/Scene5CloudflareFinale';

interface VideoStageProps {
  time: number;
  isPlaying: boolean;
  onSeek: (seconds: number) => void;
  onTogglePlay: () => void;
}

export const VideoStage: React.FC<VideoStageProps> = ({
  time,
  isPlaying,
  onSeek,
  onTogglePlay,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(0.65);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setScale(computeStageScale(rect.width, rect.height));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener('resize', update);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const activeScene = getSceneAtTime(time);

  return (
    <div
      ref={containerRef}
      data-testid="video-stage"
      data-scene={activeScene.id}
      data-time={time.toFixed(2)}
      data-playing={isPlaying ? 'true' : 'false'}
      className="relative w-full aspect-video max-h-full bg-[#080C12] border border-[#243042] rounded-sm overflow-hidden select-none shadow-2xl"
    >
      {/* Scaled exact 1920x1080 broadcast master composition */}
      <div
        className="absolute top-1/2 left-1/2 origin-center"
        style={{
          width: `${STAGE_WIDTH}px`,
          height: `${STAGE_HEIGHT}px`,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {activeScene.id === 'scene-1' && <Scene1BrandReveal time={time} />}
        {activeScene.id === 'scene-2' && <Scene2ModelB time={time} />}
        {activeScene.id === 'scene-3' && <Scene3AstryxApp time={time} onSeek={onSeek} />}
        {activeScene.id === 'scene-4' && <Scene4AssetsPack time={time} />}
        {activeScene.id === 'scene-5' && <Scene5CloudflareFinale time={time} />}
      </div>

      {/* Subtle click-to-pause overlay except on interactive Scene 3 tabs */}
      {activeScene.id !== 'scene-3' && (
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause walkthrough video' : 'Play walkthrough video'}
          className="absolute inset-0 z-10 w-full h-full bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B82F6]"
        />
      )}
    </div>
  );
};
