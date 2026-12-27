// npm run solutions: every solution passes on the correct app and fails on the broken one for the
// reason written in solutions/expected-failures.json.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, runPlaywright, stop } from './playwright.mjs';
import { findProblems } from './verdict.mjs';

const expected = JSON.parse(
  readFileSync(join(root, 'solutions', 'expected-failures.json'), 'utf8'),
);
const tasks = readdirSync(join(root, 'tasks')).sort();
if (tasks.join() !== Object.keys(expected).join())
  stop('Lista zadań w solutions/expected-failures.json jest inna niż w folderze tasks.');

let isGood = true;
for (const task of tasks) {
  const args = ['--config=scripts/internal.config.ts', '--project=solutions', `solutions/${task}/`];
  const [correct, broken] = ['correct', 'broken'].map((version) =>
    runPlaywright(args, version, { reporter: 'null', isQuiet: true }),
  );
  const problems = findProblems(correct, broken, expected[task]);
  const count = ({ tests }) =>
    `${tests.filter(({ status }) => status === 'expected').length}/${tests.length}`;
  console.log(
    `${problems.length ? 'ŹLE ' : 'OK  '} ${task}: zaliczone na poprawnej ${count(correct)}, na wersji z błędem ${count(broken)}`,
  );
  for (const problem of problems) console.log(`     ${problem}`);
  if (problems.length) isGood = false;
}
if (!isGood) stop('Któreś rozwiązanie nie działa tak, jak powinno.');
console.log('\nKażde rozwiązanie jest zielone na poprawnej wersji i wykrywa celowy błąd.');
