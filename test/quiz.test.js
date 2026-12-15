import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../public/js/main.js', import.meta.url), 'utf8');
test('learning app contains three quiz questions', () => {
  assert.equal((source.match(/prompt:/g) || []).length, 3);
});
test('quiz answer indices are within the option arrays', () => {
  const entries = [...source.matchAll(/options: \[(.*?)\], answer: (\d)/gs)];
  assert.equal(entries.length, 3);
  for (const [, options, answer] of entries) {
    assert.ok(Number(answer) >= 0 && Number(answer) < (options.match(/'/g) || []).length / 2);
  }
});
test('app does not request geolocation or render navigation guidance', () => {
  assert.doesNotMatch(source, /geolocation|watchPosition|navigator\.vibrate|coordinates|route simulator/i);
});
