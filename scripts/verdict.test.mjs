import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { listTasks, readReport } from './playwright.mjs';
import { findProblems, judgeBrokenRun, judgeCorrectRun } from './verdict.mjs';

const run = (...tests) => ({
  isStarted: true,
  tests: tests.map(([title, status, error = '']) => ({ title, status, error })),
});
const passed = run(['limit', 'expected'], ['other', 'expected']);
const expected = { test: 'limit', reason: 'Received: ""' };
const reason = 'Error: expect(locator).toHaveText() failed\nReceived: ""';

test('accepts a solution that fails once, for the expected reason', () => {
  const broken = run(['limit', 'unexpected', reason], ['other', 'expected']);
  assert.deepEqual(findProblems(passed, broken, expected), []);
});

test('stops a solution that detects nothing', () => {
  assert.match(findProblems(passed, passed, expected).join(), /nie wykrywa błędu/);
});

test('stops a solution that fails for another reason', () => {
  const timeout = run(['limit', 'unexpected', 'Test timeout'], ['other', 'expected']);
  assert.match(findProblems(passed, timeout, expected).join(), /z innego powodu/);
});

test('stops a solution that also fails elsewhere, or on the correct app', () => {
  const both = run(['limit', 'unexpected', reason], ['other', 'unexpected', reason]);
  assert.match(findProblems(passed, both, expected).join(), /nie powinien zareagować/);
  assert.match(findProblems(both, both, expected).join(), /nie przechodzi na poprawnej/);
});

test('stops a run without tests or with an error outside tests', () => {
  assert.equal(readReport(undefined).isStarted, false);
  assert.equal(readReport({ suites: [], errors: [] }).isStarted, false);
  const nothing = { isStarted: false, tests: [] };
  assert.equal(findProblems(nothing, nothing, expected).length, 1);
  assert.equal(judgeCorrectRun(nothing)?.isGood, false);
  assert.equal(judgeBrokenRun(nothing).isGood, false);
});

test('tells a reader what the result means', () => {
  assert.match(judgeCorrectRun(run(['a', 'skipped'])).text, /czeka na Twój test/);
  assert.match(judgeCorrectRun(run(['a', 'unexpected'])).text, /czerwony na poprawnej/);
  assert.match(
    judgeCorrectRun(run(['a', 'unexpected', "Executable doesn't exist at x"])).text,
    /Brakuje przeglądarki/,
  );
  assert.equal(judgeCorrectRun(passed), undefined);
  assert.match(judgeBrokenRun(passed).text, /niczego nie wykrywa/);
  assert.equal(judgeBrokenRun(run(['a', 'unexpected', reason])).isGood, true);
});

test('lists only folders of tasks', () => {
  const folder = mkdtempSync(join(tmpdir(), 'tasks-'));
  try {
    for (const name of ['2-second', '1-first', 'notes']) mkdirSync(join(folder, name));
    for (const name of ['.DS_Store', '3-file']) writeFileSync(join(folder, name), '');
    assert.deepEqual(listTasks(folder), ['1-first', '2-second']);
  } finally {
    rmSync(folder, { recursive: true });
  }
});
