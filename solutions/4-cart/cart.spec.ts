import { expect, test, type Page } from '@playwright/test';

const summaryOf = (page: Page) =>
  page.getByRole('list', { name: 'Podsumowanie' }).getByRole('listitem');

async function openCartWithCups(page: Page, count: number) {
  await page.goto('/cart');
  for (let added = 0; added < count; added += 1) {
    await page.getByRole('button', { name: 'Dodaj: Kubek' }).click();
  }
}

test('dolicza dostawę poniżej 300 pkt', async ({ page }) => {
  await openCartWithCups(page, 2);
  await expect(summaryOf(page)).toHaveText([
    'Produkty: 200 pkt',
    'Dostawa: 30 pkt',
    'Razem: 230 pkt',
  ]);
});

test('daje darmową dostawę od 300 pkt', async ({ page }) => {
  await openCartWithCups(page, 3);
  await expect(summaryOf(page)).toHaveText([
    'Produkty: 300 pkt',
    'Dostawa: 0 pkt',
    'Razem: 300 pkt',
  ]);
});

test('znowu dolicza dostawę po zejściu poniżej 300 pkt', async ({ page }) => {
  await openCartWithCups(page, 3);
  await page.getByRole('button', { name: 'Odejmij: Kubek' }).click();
  await expect(summaryOf(page)).toHaveText([
    'Produkty: 200 pkt',
    'Dostawa: 30 pkt',
    'Razem: 230 pkt',
  ]);
});
