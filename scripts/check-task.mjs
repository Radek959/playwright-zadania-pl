// npm run check orders: do the reader's tests pass on the correct app and react to the bug?
import { readTask, runPlaywright, stop } from './playwright.mjs';
import { judgeBrokenRun, judgeCorrectRun } from './verdict.mjs';

const args = ['--project=tasks', `tasks/${readTask('check')}/`];

console.log('1/2. Wersja poprawna: test ma być zielony');
const problem = judgeCorrectRun(runPlaywright(args, 'correct'));
if (problem) stop(`Wynik: ${problem.text}`);

console.log('\n2/2. Wersja z celowym błędem: test ma być czerwony');
const verdict = judgeBrokenRun(runPlaywright(args, 'broken'));
if (!verdict.isGood) stop(`Wynik: ${verdict.text}`);
console.log(`\nWynik: ${verdict.text}`);
