// npm run task orders: the reader's tests on the correct version of the app.
import { readTask, runPlaywright } from './playwright.mjs';

const { status, tests } = runPlaywright(
  ['--project=tasks', `tasks/${readTask('task')}/`],
  'correct',
);
if (tests.length > 0 && tests.every((test) => test.status === 'skipped'))
  console.log(
    '\nTo zadanie czeka na Twój test, więc Playwright go pominął. Zmień "test.fixme" na "test" w pliku zadania.',
  );
process.exitCode = status ?? 1;
