// Node has a built-in test runner since v18: no Jest/Mocha needed.
const test = require('node:test');
const assert = require('node:assert');
const { readingTime } = require('./index.js');

test('short text is at least 1 minute', () => {
  assert.strictEqual(readingTime('hello world'), 1);
});

test('440 words at 220 wpm is 2 minutes', () => {
  assert.strictEqual(readingTime('word '.repeat(440)), 2);
});

test('rounds up partial minutes', () => {
  assert.strictEqual(readingTime('word '.repeat(221)), 2);
});
