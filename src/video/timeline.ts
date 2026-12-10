export const VIDEO_FPS = 30;
export const VIDEO_DURATION = 90; // 90 seconds -> 2,700 frames at 30fps
export const TOTAL_FRAMES = VIDEO_DURATION * VIDEO_FPS;
export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

export type SceneId = 'scene-1' | 'scene-2' | 'scene-3' | 'scene-4' | 'scene-5';

export interface SceneDefinition {
  id: SceneId;
  index: number;
  code: string;
  title: string;
  shortLabel: string;
  start: number;
  end: number;
  voiceover: string;
}

export const SCENES: readonly SceneDefinition[] = [
  {
    id: 'scene-1',
    index: 0,
    code: '01',
    title: 'Brand & V2-C Logo Reveal',
    shortLabel: 'Brand Reveal',
    start: 0,
    end: 12,
    voiceover:
      "Privacy hardware shouldn't feel like a black box. Meet Deadbolt Tech — Australia's digital-first sovereign hardware and zero-access repair lab.",
  },
  {
    id: 'scene-2',
    index: 1,
    code: '02',
    title: 'Model B Business Model & Roobotech Benchmark',
    shortLabel: 'Model B Loop',
    start: 12,
    end: 26,
    voiceover:
      'Modeled on circular refurbishing trust, Deadbolt Tech operates 100% online across Australia — replacing retail overhead with tamper-evident AusPost Express kits, 40-point QA grading, and full Australian Consumer Law warranties.',
  },
  {
    id: 'scene-3',
    index: 2,
    code: '03',
    title: 'Four Sovereign Pillars, Live Configurator & Seal Portal',
    shortLabel: 'Astryx App v2',
    start: 26,
    end: 46,
    voiceover:
      "Built on Meta's Astryx design system, customers configure GrapheneOS Pixels with storage tiers, finishes, YubiKeys, and Faraday pouches in real-time AUD, harden ThinkPads and WireGuard routers, book zero-access OEM repairs, or track serialized seals live.",
  },
  {
    id: 'scene-4',
    index: 3,
    code: '04',
    title: 'Full Assets Pack, Physical Kit & Seal Verification',
    shortLabel: 'Physical Kit',
    start: 46,
    end: 62,
    voiceover:
      'Every dispatch ships with physical chain-of-custody collateral — serialized tamper seals linked directly to the live 40-point QA tracking portal, printed verification manifests, and community proof for Reddit, Lemmy, and YouTube teardowns.',
  },
  {
    id: 'scene-5',
    index: 4,
    code: '05',
    title: '$0/mo Cloudflare Architecture & Launch Finale',
    shortLabel: 'Edge & Finale',
    start: 62,
    end: 90,
    voiceover:
      'Zero-cost Cloudflare edge infrastructure, verifiable open-source security, and physical repair craft. Deadbolt Tech — verifiable endpoints, zero blind trust.',
  },
] as const;

export interface PillarCue {
  index: number;
  id: 'pixels' | 'hardening' | 'repair' | 'trust';
  label: string;
  start: number;
  end: number;
}

export const SCENE_3_PILLARS: readonly PillarCue[] = [
  { index: 0, id: 'pixels', label: 'Encrypted Pixels', start: 26, end: 31 },
  { index: 1, id: 'hardening', label: 'Laptop & Network', start: 31, end: 36 },
  { index: 2, id: 'repair', label: 'Zero-Access Repair', start: 36, end: 41 },
  { index: 3, id: 'trust', label: 'Astryx Style Guide', start: 41, end: 46 },
] as const;

export function clamp(value: number, min = 0, max = 1): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function rangeProgress(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp((t - start) / (end - start), 0, 1);
}

export function easeOutCubic(x: number): number {
  const t = clamp(x);
  return 1 - Math.pow(1 - t, 3);
}

export function easeInOutQuart(x: number): number {
  const t = clamp(x);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

/**
 * Mechanical deadbolt locking curve: fast machined slide into bore followed
 * by a tight damped detent snap without floaty bounce.
 */
export function easeDeadboltSnap(x: number): number {
  const t = clamp(x);
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  if (t < 0.82) {
    return easeInOutQuart(t / 0.82) * 1.025;
  }
  const settle = (t - 0.82) / 0.18;
  return 1.025 - 0.025 * easeOutCubic(settle);
}

export function getSceneAtTime(timeSeconds: number): SceneDefinition {
  const safe = clamp(timeSeconds, 0, VIDEO_DURATION);
  for (let i = 0; i < SCENES.length; i++) {
    const scene = SCENES[i];
    if (safe >= scene.start && safe < scene.end) {
      return scene;
    }
  }
  return SCENES[SCENES.length - 1];
}

export function getSceneProgress(timeSeconds: number, scene: SceneDefinition): number {
  return rangeProgress(timeSeconds, scene.start, scene.end);
}

export function getPillarAtTime(timeSeconds: number): PillarCue {
  for (let i = 0; i < SCENE_3_PILLARS.length; i++) {
    const pillar = SCENE_3_PILLARS[i];
    if (timeSeconds >= pillar.start && timeSeconds < pillar.end) {
      return pillar;
    }
  }
  return timeSeconds < SCENE_3_PILLARS[0].start
    ? SCENE_3_PILLARS[0]
    : SCENE_3_PILLARS[SCENE_3_PILLARS.length - 1];
}

export function getFrameNumber(timeSeconds: number): number {
  const safe = clamp(timeSeconds, 0, VIDEO_DURATION);
  return Math.min(TOTAL_FRAMES, Math.floor(safe * VIDEO_FPS));
}

export function formatTimecode(timeSeconds: number, includeFrames = true): string {
  const safe = clamp(timeSeconds, 0, VIDEO_DURATION);
  const totalFrames = Math.round(safe * VIDEO_FPS);
  const frames = totalFrames % VIDEO_FPS;
  const totalWholeSeconds = Math.floor(totalFrames / VIDEO_FPS);
  const minutes = Math.floor(totalWholeSeconds / 60);
  const seconds = totalWholeSeconds % 60;

  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  if (!includeFrames) {
    return `${mm}:${ss}`;
  }
  const ff = String(frames).padStart(2, '0');
  return `${mm}:${ss}:${ff}`;
}

export type AppViewMode = 'walkthrough' | 'teardowns' | 'configurator' | 'tracker' | 'docs';

export interface InitialPlayerState {
  view: AppViewMode;
  sealCode: string | null;
  docChapter: string | null;
  time: number;
  isPlaying: boolean;
  showCaptions: boolean;
}

export function parseInitialPlayerState(search: string): InitialPlayerState {
  const params = new URLSearchParams(search);
  let time = 0;

  const viewParam = params.get('view');
  const view: AppViewMode =
    viewParam === 'configurator' ||
    viewParam === 'tracker' ||
    viewParam === 'teardowns' ||
    viewParam === 'docs'
      ? viewParam
      : 'walkthrough';

  const sealParam = params.get('seal');
  const sealCode = sealParam ? sealParam.trim().toUpperCase() : null;

  const docParam = params.get('doc');
  const docChapter = docParam ? docParam.trim().toLowerCase() : null;

  const sceneParam = params.get('scene');
  if (sceneParam) {
    const idx = Number.parseInt(sceneParam, 10) - 1;
    if (Number.isFinite(idx) && idx >= 0 && idx < SCENES.length) {
      time = SCENES[idx].start;
    }
  }

  const tParam = params.get('t');
  if (tParam !== null) {
    const parsed = Number.parseFloat(tParam);
    if (Number.isFinite(parsed)) {
      time = clamp(parsed, 0, VIDEO_DURATION);
    }
  }

  const pausedParam = params.get('paused');
  const autostartParam = params.get('autostart');
  const isPlaying =
    pausedParam === '1' || pausedParam === 'true'
      ? false
      : autostartParam === '0'
        ? false
        : true;

  const captionsParam = params.get('cc');
  const showCaptions = captionsParam === '0' || captionsParam === 'false' ? false : true;

  return { view, sealCode, docChapter, time, isPlaying, showCaptions };
}

export function computeStageScale(containerWidth: number, containerHeight: number): number {
  if (containerWidth <= 0 || containerHeight <= 0) return 0.5;
  return Math.min(containerWidth / STAGE_WIDTH, containerHeight / STAGE_HEIGHT);
}

/**
 * Returns the list of mechanical Foley timestamps (in seconds) across the 90s timeline.
 */
export interface FoleyCue {
  time: number;
  kind: 'deadbolt-lock' | 'detent-click' | 'tab-switch' | 'final-lock';
}

export const FOLEY_CUES: readonly FoleyCue[] = [
  { time: 1.85, kind: 'deadbolt-lock' },
  { time: 12.0, kind: 'detent-click' },
  { time: 26.0, kind: 'detent-click' },
  { time: 31.0, kind: 'tab-switch' },
  { time: 36.0, kind: 'tab-switch' },
  { time: 41.0, kind: 'tab-switch' },
  { time: 46.0, kind: 'detent-click' },
  { time: 62.0, kind: 'detent-click' },
  { time: 75.2, kind: 'final-lock' },
] as const;

export function findTriggeredFoley(prevTime: number, nextTime: number): FoleyCue | null {
  if (nextTime <= prevTime || nextTime - prevTime > 0.5) return null;
  for (let i = 0; i < FOLEY_CUES.length; i++) {
    const cue = FOLEY_CUES[i];
    if (cue.time > prevTime && cue.time <= nextTime) {
      return cue;
    }
  }
  return null;
}
