import { expect, test } from '@playwright/test';

test('anulowane zamówienie nie trafia na listę do wysłania', async ({ page }) => {
  await page.goto('/orders');
  const orders = page.getByRole('list', { name: 'Do wysłania' }).getByRole('listitem');

  await expect(page.getByRole('status')).toHaveText('Wczytuję zamówienia');
  await expect(orders).toHaveText([/Z-101/, /Z-102/, /Z-105/]);
  await expect(page.getByRole('status')).toHaveText('Liczba zamówień: 3');
});
