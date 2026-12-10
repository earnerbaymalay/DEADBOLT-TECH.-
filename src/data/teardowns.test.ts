import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TEARDOWN_REELS,
  getTeardownStageAtTime,
  getTeardownStageProgress,
  interpolateTeardownCamera,
} from './teardowns';

test('teardown reels define contiguous 15s 3-stage sequences with generated macro photography', () => {
  assert.equal(TEARDOWN_REELS.length, 2);
  for (const reel of TEARDOWN_REELS) {
    assert.equal(reel.durationSec, 15);
    assert.equal(reel.stages.length, 3);
    assert.equal(reel.stages[0].startSec, 0);
    assert.equal(reel.stages[2].endSec, 15);
    for (let i = 1; i < reel.stages.length; i++) {
      assert.equal(reel.stages[i].startSec, reel.stages[i - 1].endSec);
    }
    for (const stage of reel.stages) {
      assert.ok(stage.imagePath.startsWith('/src/assets/images/teardown_'));
      assert.ok(stage.callouts.length >= 2);
    }
  }
});

test('getTeardownStageAtTime resolves boundaries accurately', () => {
  const reel = TEARDOWN_REELS[0];
  assert.equal(getTeardownStageAtTime(reel, 0).code, '01');
  assert.equal(getTeardownStageAtTime(reel, 4.99).code, '01');
  assert.equal(getTeardownStageAtTime(reel, 5.0).code, '02');
  assert.equal(getTeardownStageAtTime(reel, 10.0).code, '03');
  assert.equal(getTeardownStageAtTime(reel, 15.0).code, '03');
});

test('interpolateTeardownCamera eases smoothly between start and end camera keyframes', () => {
  const stage = TEARDOWN_REELS[0].stages[0];
  const p0 = interpolateTeardownCamera(stage, 0);
  const pMid = interpolateTeardownCamera(stage, 0.5);
  const p1 = interpolateTeardownCamera(stage, 1);

  assert.equal(p0.scale, stage.camera.scaleFrom);
  assert.equal(p1.scale, stage.camera.scaleTo);
  assert.ok(
    pMid.scale > Math.min(stage.camera.scaleFrom, stage.camera.scaleTo) &&
      pMid.scale < Math.max(stage.camera.scaleFrom, stage.camera.scaleTo),
  );
  assert.equal(getTeardownStageProgress(stage, 2.5), 0.5);
});
