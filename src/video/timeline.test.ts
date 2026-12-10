import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VIDEO_DURATION,
  VIDEO_FPS,
  TOTAL_FRAMES,
  SCENES,
  getSceneAtTime,
  getSceneProgress,
  getPillarAtTime,
  formatTimecode,
  getFrameNumber,
  easeDeadboltSnap,
  parseInitialPlayerState,
  computeStageScale,
  findTriggeredFoley,
} from './timeline';

test('timeline spans exactly 90 seconds (2700 frames at 30fps) with contiguous scenes', () => {
  assert.equal(VIDEO_DURATION, 90);
  assert.equal(VIDEO_FPS, 30);
  assert.equal(TOTAL_FRAMES, 2700);
  assert.equal(SCENES.length, 5);
  assert.equal(SCENES[0].start, 0);
  assert.equal(SCENES[SCENES.length - 1].end, 90);

  for (let i = 1; i < SCENES.length; i++) {
    assert.equal(SCENES[i].start, SCENES[i - 1].end);
  }
});

test('getSceneAtTime resolves exact storyboard timestamps', () => {
  assert.equal(getSceneAtTime(0).id, 'scene-1');
  assert.equal(getSceneAtTime(11.9).id, 'scene-1');
  assert.equal(getSceneAtTime(12.0).id, 'scene-2');
  assert.equal(getSceneAtTime(26.0).id, 'scene-3');
  assert.equal(getSceneAtTime(46.0).id, 'scene-4');
  assert.equal(getSceneAtTime(62.0).id, 'scene-5');
  assert.equal(getSceneAtTime(90.0).id, 'scene-5');
});

test('getPillarAtTime cycles all 4 Astryx pillars evenly across Scene 3', () => {
  assert.equal(getPillarAtTime(26.5).id, 'pixels');
  assert.equal(getPillarAtTime(32.0).id, 'hardening');
  assert.equal(getPillarAtTime(38.0).id, 'repair');
  assert.equal(getPillarAtTime(43.5).id, 'trust');
});

test('formatTimecode formats MM:SS:FF at 30fps accurately', () => {
  assert.equal(formatTimecode(0), '00:00:00');
  assert.equal(formatTimecode(12.5), '00:12:15');
  assert.equal(formatTimecode(62.0), '01:02:00');
  assert.equal(formatTimecode(90.0), '01:30:00');
  assert.equal(formatTimecode(46.0, false), '00:46');
  assert.equal(getFrameNumber(90), 2700);
});

test('easeDeadboltSnap begins at 0, overshoots tightly on detent, and locks cleanly at 1', () => {
  assert.equal(easeDeadboltSnap(0), 0);
  assert.ok(easeDeadboltSnap(0.82) > 1.0 && easeDeadboltSnap(0.82) <= 1.03);
  assert.equal(easeDeadboltSnap(1), 1);
});

test('parseInitialPlayerState supports ?t, ?scene, ?view, ?seal, ?doc, ?paused, and ?cc query flags', () => {
  assert.deepEqual(parseInitialPlayerState('?t=29.5&paused=1&cc=0'), {
    view: 'walkthrough',
    sealCode: null,
    docChapter: null,
    time: 29.5,
    isPlaying: false,
    showCaptions: false,
  });
  assert.deepEqual(parseInitialPlayerState('?scene=4&paused=1'), {
    view: 'walkthrough',
    sealCode: null,
    docChapter: null,
    time: 46,
    isPlaying: false,
    showCaptions: true,
  });
  assert.deepEqual(parseInitialPlayerState('?view=tracker&seal=dbt-au-20261210-0941'), {
    view: 'tracker',
    sealCode: 'DBT-AU-20261210-0941',
    docChapter: null,
    time: 0,
    isPlaying: true,
    showCaptions: true,
  });
  assert.deepEqual(parseInitialPlayerState('?view=docs&doc=GrapheneOS'), {
    view: 'docs',
    sealCode: null,
    docChapter: 'grapheneos',
    time: 0,
    isPlaying: true,
    showCaptions: true,
  });
  assert.deepEqual(parseInitialPlayerState('?view=teardowns'), {
    view: 'teardowns',
    sealCode: null,
    docChapter: null,
    time: 0,
    isPlaying: true,
    showCaptions: true,
  });
  assert.deepEqual(parseInitialPlayerState(''), {
    view: 'walkthrough',
    sealCode: null,
    docChapter: null,
    time: 0,
    isPlaying: true,
    showCaptions: true,
  });
});

test('findTriggeredFoley triggers mechanical cues only on forward frame steps', () => {
  assert.equal(findTriggeredFoley(1.8, 1.9)?.kind, 'deadbolt-lock');
  assert.equal(findTriggeredFoley(30.95, 31.05)?.kind, 'tab-switch');
  assert.equal(findTriggeredFoley(75.15, 75.25)?.kind, 'final-lock');
  assert.equal(findTriggeredFoley(0, 15), null); // Large scrub jump should not fire mid-scrub Foley
});

test('computeStageScale preserves 16:9 fit without overflow', () => {
  assert.equal(computeStageScale(1920, 1080), 1);
  assert.equal(computeStageScale(960, 600), 0.5);
  assert.equal(getSceneProgress(19, SCENES[1]), 0.5);
});
