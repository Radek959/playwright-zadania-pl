import { expect, test } from '@playwright/test';

// Wymagania i podpowiedzi są w pliku README.md w tym folderze.
// 1. Zmień "test.fixme" na "test".
// 2. Zastąp linię z "throw" własnymi krokami i asercjami.
test.fixme('przyjmuje poprawną rezerwację', async ({ page }) => {
  await page.goto('/booking');
  throw new Error('Tu napisz swój test i usuń tę linię');
});
