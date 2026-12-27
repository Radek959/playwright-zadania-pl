import { expect, test } from '@playwright/test';

test('otwiera zamówienia z listy aplikacji', async ({ page }) => {
  // 1. Otwórz stronę. Początek adresu jest w playwright.config.ts.
  await page.goto('/');

  // 2. Znajdź link po roli i nazwie, tak jak znajduje go użytkownik, i kliknij.
  await page.getByRole('link', { name: 'Zamówienia do wysłania' }).click();

  // 3. Sprawdź wynik. Asercja z "await expect" sama czeka, aż warunek będzie spełniony.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Zamówienia do wysłania');
});
