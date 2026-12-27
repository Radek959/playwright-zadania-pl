// Decides what two runs of the same tests say: one on the correct app and one on the broken app.

const withStatus = (tests, status) => tests.filter((test) => test.status === status);

const missing = { isGood: false, text: 'Testy się nie uruchomiły. Przeczytaj komunikat wyżej.' };

/** After the run on the correct version. Undefined means: go on to the broken one. */
export function judgeCorrectRun({ isStarted, tests }) {
  if (!isStarted) return missing;
  if (tests.some(({ error }) => error.includes("Executable doesn't exist")))
    return {
      isGood: false,
      text: 'Brakuje przeglądarki. Uruchom: npx playwright install chromium',
    };
  if (withStatus(tests, 'skipped').length === tests.length)
    return {
      isGood: false,
      text: 'To zadanie czeka na Twój test. Otwórz plik .spec.ts w folderze zadania i zmień "test.fixme" na "test".',
    };
  if (withStatus(tests, 'expected').length + withStatus(tests, 'skipped').length < tests.length)
    return {
      isGood: false,
      text: 'Test jest czerwony na poprawnej wersji aplikacji. Popraw test i uruchom polecenie jeszcze raz.',
    };
  return undefined;
}

/** After the run on the broken version. */
export function judgeBrokenRun({ isStarted, tests }) {
  if (!isStarted) return missing;
  const failed = withStatus(tests, 'unexpected');
  if (failed.length === 0)
    return {
      isGood: false,
      text: 'Test jest zielony także na wersji z błędem, więc niczego nie wykrywa. Porównaj asercje z wymaganiami.',
    };
  return {
    isGood: true,
    text: [
      'Zielony na poprawnej wersji, czerwony na wersji z błędem. Te testy zareagowały na błąd:',
      ...failed.map(({ title }) => `  - ${title}`),
      'Przeczytaj komunikat wyżej i sprawdź, które wymaganie łamie aplikacja.',
    ].join('\n'),
  };
}

/** Problems with a solution. It has to pass, and then fail in one place for the expected reason. */
export function findProblems(correct, broken, expected) {
  const problems = [];
  if (!correct.isStarted || !broken.isStarted) return ['testy się nie uruchomiły'];
  for (const { title, status } of correct.tests)
    if (status !== 'expected') problems.push(`"${title}" nie przechodzi na poprawnej wersji`);

  const reacted = broken.tests.filter(({ status }) => status !== 'expected');
  if (!reacted.some(({ title }) => title === expected.test))
    problems.push(`"${expected.test}" nie wykrywa błędu`);
  for (const { title, status, error } of reacted) {
    if (title !== expected.test) problems.push(`"${title}" nie powinien zareagować na błąd`);
    else if (
      status !== 'unexpected' ||
      !error.includes('expect(') ||
      !error.includes(expected.reason)
    )
      problems.push(`"${title}" pada z innego powodu niż ${expected.reason}`);
  }
  return problems;
}
