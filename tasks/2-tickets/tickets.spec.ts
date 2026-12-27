import { expect, test } from '@playwright/test';

// Wymagania i podpowiedzi są w pliku README.md w tym folderze.
// 1. Zmień "test.fixme" na "test".
// 2. Zastąp linię z "throw" własnymi krokami i asercjami.
test.fixme('zamyka pilne zgłoszenia i zostawia zwykłe', async ({ page }) => {
  await page.goto('/tickets');
  throw new Error('Tu napisz swój test i usuń tę linię');
});
