import { expect, test } from '@playwright/test';

test('zamyka pilne zgłoszenia i zostawia zwykłe', async ({ page }) => {
  await page.goto('/tickets');
  const open = page.getByRole('list', { name: 'Otwarte' }).getByRole('listitem');
  const closed = page.getByRole('list', { name: 'Zamknięte' }).getByRole('listitem');

  for (const title of ['Drukarka nie drukuje', 'Brak dostępu do poczty', 'Zablokowane konto']) {
    const ticket = open.filter({ hasText: title });
    await ticket.getByRole('button', { name: 'Zamknij' }).click();
    await expect(closed.first()).toContainText(title);
  }

  await expect(open).toHaveText([/Pęknięta klawiatura/, /Nowy monitor/]);
  await expect(closed).toHaveCount(3);
});
