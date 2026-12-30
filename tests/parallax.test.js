import assert from 'node:assert/strict';
import test from 'node:test';
import { perspective, walkPose } from '../src/effects/parallax.js';

test('the walk starts in the old room and ends squarely in the new one', () => {
  const start = walkPose(0);
  assert.deepEqual(start.leaving, { scale: 1, alpha: 1, lean: 0 });
  assert.equal(start.entering.alpha, 0);
  assert.equal(start.effects, 0);
  const end = walkPose(1);
  assert.equal(end.leaving.alpha, 0);
  assert.deepEqual(end.entering, { scale: 1, alpha: 1, top: 0, side: 0, round: 0 });
  assert(Math.abs(end.effects - 1) < 1e-9);
});

test('both rooms only ever move forward, without jumps', () => {
  let last = walkPose(0);
  for (let i = 1; i <= 200; i++) {
    const next = walkPose(i / 200);
    for (const part of ['leaving', 'entering']) {
      const change = next[part].scale - last[part].scale;
      assert(change >= 0 && change < 0.06, `${part} moved ${change} at ${i / 200}`);
    }
    last = next;
  }
});

test('walls and floor rush past while the doorway holds still', () => {
  for (const tall of [true, false]) {
    assert.equal(perspective(0.5, 0.5, tall, 1), 1);
    for (const [x, y] of [[0, 0.3], [1, 0.3], [0.5, 1]]) {
      assert.equal(perspective(x, y, tall, 0), 1);
      assert(Math.abs(perspective(x, y, tall, 1) - 0.62) < 1e-9);
    }
  }
});
