import assert from 'node:assert/strict';
import { test } from 'node:test';
import { draw } from '../src/projects/secret-clause/draw.ts';

test('everyone gives once, receives once and never has themselves', () => {
  for (let n = 2; n <= 12; n++)
    for (let i = 0; i < 200; i++) {
      const last = draw(n)!.at(-1)!;
      assert.deepEqual(
        [...last].sort((a, b) => a - b),
        last.map((_, k) => k),
      );
      assert.ok(last.every((r, g) => r !== g));
    }
});

test('only shuffles where someone has themselves are thrown away', () => {
  for (let i = 0; i < 500; i++)
    for (const s of draw(5)!.slice(0, -1)) assert.ok(s.some((r, g) => r === g));
});

test('all 9 draws of 4 people are about equally likely', () => {
  const counts = new Map<string, number>();
  for (let i = 0; i < 18000; i++) {
    const k = draw(4)!.at(-1)!.join('');
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  assert.equal(counts.size, 9);
  // 2000 expected each, standard deviation about 42.
  for (const n of counts.values())
    assert.ok(Math.abs(n - 2000) < 300, String(n));
});

test('one person cannot draw', () => assert.equal(draw(1), null));
