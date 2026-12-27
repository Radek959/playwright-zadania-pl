// Starts Playwright on one version of the app and reads the results.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';

export const root = fileURLToPath(new URL('..', import.meta.url));
const cli = join(root, 'node_modules', '@playwright', 'test', 'cli.js');
const summary = join(root, 'test-results', 'summary.json');

export function stop(message) {
  console.error(`\n${message}`);
  process.exit(1);
}

/** Folders such as "1-orders". Other things, for example .DS_Store on macOS, are not tasks. */
export const listTasks = (folder = join(root, 'tasks')) =>
  readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d-/.test(entry.name))
    .map(({ name }) => name)
    .sort();

/** Folder of the task given by its name or number: "orders" and "1" both give "1-orders". */
export function readTask(command) {
  const folders = listTasks();
  const names = folders.map((folder) => folder.slice(2));
  const asked = process.argv[2];
  const folder = folders.find((one) => [one, one[0], one.slice(2)].includes(asked));
  return (
    folder ??
    stop(`Podaj nazwę zadania: ${names.join(', ')}.\nNa przykład: npm run ${command} ${names[0]}`)
  );
}

/** @param {'correct' | 'broken'} version */
export function runPlaywright(args, version, { reporter = 'list,html', isQuiet = false } = {}) {
  if (!existsSync(cli)) stop('Brakuje pakietów. Uruchom najpierw: npm ci');
  rmSync(summary, { force: true });
  const { status } = spawnSync(
    process.execPath,
    [cli, 'test', ...args, `--reporter=${reporter},json`],
    {
      cwd: root,
      stdio: isQuiet ? ['ignore', 'ignore', 'inherit'] : 'inherit',
      env: {
        ...process.env,
        APP_VERSION: version,
        PLAYWRIGHT_HTML_OPEN: 'never',
        PLAYWRIGHT_JSON_OUTPUT_FILE: summary,
      },
    },
  );
  const report = existsSync(summary) ? JSON.parse(readFileSync(summary, 'utf8')) : undefined;
  return { status, ...readReport(report) };
}

/** @returns {{ isStarted: boolean, tests: { title: string, status: string, error: string }[] }} */
export function readReport(report) {
  const collect = (suite) => [
    ...(suite.specs ?? []).flatMap(({ title, tests }) =>
      tests.map(({ status, results }) => ({
        title,
        // "expected", "unexpected", "flaky" or "skipped".
        status,
        error: stripVTControlCharacters(
          results.flatMap(({ errors }) => errors.map(({ message }) => message)).join('\n'),
        ),
      })),
    ),
    ...(suite.suites ?? []).flatMap(collect),
  ];
  const tests = (report?.suites ?? []).flatMap(collect);
  return { isStarted: tests.length > 0 && report.errors.length === 0, tests };
}
