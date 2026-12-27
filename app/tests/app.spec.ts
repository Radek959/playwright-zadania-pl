import { expect, test } from '@playwright/test';

// Requirements from the tasks that the solutions do not check. The solutions check the rest, so a
// reader can trust the correct version of the app.
const broken = 'http://127.0.0.1:3211';
const paths = ['/', '/orders', '/tickets', '/booking', '/cart'];

test('every app opens without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', ({ message }) => errors.push(message));
  page.on('response', (response) => {
    if (!response.ok()) errors.push(`${response.status()} ${response.url()}`);
  });
  for (const address of ['', broken])
    for (const path of paths) {
      await page.goto(address + path);
      await expect(page.getByText('Wszystkie dane są wymyślone')).toBeVisible();
    }
  expect(errors).toEqual([]);
});

test('both versions look the same until the bug shows', async ({ page, request }) => {
  // Right after opening: "/orders" has no orders yet. Headers, title and all attributes count too.
  const open = async (address: string) => {
    const response = await page.goto(address);
    const { date, ...headers } = (await response?.allHeaders()) ?? {};
    return { headers, html: await page.content() };
  };
  for (const path of paths) expect(await open(broken + path), path).toEqual(await open(path));

  // Proof that these were two versions. The word is only in the script, which no page shows.
  expect(await (await request.get('/version.js')).text()).toContain('hasBug = false');
  expect(await (await request.get(`${broken}/version.js`)).text()).toContain('hasBug = true');
});

test('the server gives only files from its folder', async ({ request }) => {
  for (const path of ['/missing', '/server.mjs', '/..%2fserver.mjs', '/tests/app.spec.ts'])
    expect((await request.get(path)).status(), path).toBe(404);
});

test('tickets: starts with five open ones and puts the last closed one on top', async ({
  page,
}) => {
  await page.goto('/tickets');
  const open = page.getByRole('list', { name: 'Otwarte' }).getByRole('listitem');
  const closed = page.getByRole('list', { name: 'Zamknięte' }).getByRole('listitem');
  await expect(open).toHaveCount(5);
  await expect(closed).toHaveCount(0);

  for (const title of ['Nowy monitor', 'Pęknięta klawiatura'])
    await open.filter({ hasText: title }).getByRole('button', { name: 'Zamknij' }).click();
  await expect(closed).toHaveText([/Pęknięta klawiatura/, /Nowy monitor/]);
  await expect(open).toHaveText([/Drukarka/, /poczty/, /konto/]);
  await expect(page.getByRole('status')).toHaveText('Otwarte zgłoszenia: 3');
});

test('booking: rejects values that are not whole numbers, then accepts a corrected one', async ({
  page,
}) => {
  await page.goto('/booking');
  await page.getByLabel('Imię i nazwisko').fill('Anna Testowa');
  await page.getByLabel('E-mail').fill('anna@example.com');
  const people = page.getByLabel('Liczba osób');
  for (const value of ['', '2.5', '-1', 'dwie']) {
    await people.fill(value);
    await page.getByRole('button', { name: 'Zarezerwuj' }).click();
    await expect(people).toHaveAccessibleDescription('Błąd: Wpisz liczbę od 1 do 12');
  }
  await people.fill('4');
  await page.getByRole('button', { name: 'Zarezerwuj' }).click();
  await expect(page.getByRole('status')).toHaveText('Rezerwacja przyjęta. Liczba osób: 4');
  await expect(page.getByText('Błąd:')).toHaveCount(0);

  await people.fill('012');
  await page.getByRole('button', { name: 'Zarezerwuj' }).click();
  await expect(page.getByRole('status')).toHaveText('Rezerwacja przyjęta. Liczba osób: 12');
});

test('cart: counts pieces and points, and is empty again at the end', async ({ page }) => {
  await page.goto('/cart');
  const items = page.getByRole('list', { name: 'Koszyk' }).getByRole('listitem');
  const summary = page.getByRole('list', { name: 'Podsumowanie' }).getByRole('listitem');
  const zeros = ['Produkty: 0 pkt', 'Dostawa: 0 pkt', 'Razem: 0 pkt'];
  await expect(page.getByText('Koszyk jest pusty')).toBeVisible();
  await expect(summary).toHaveText(zeros);

  for (const name of ['Plecak', 'Notes', 'Notes'])
    await page.getByRole('button', { name: `Dodaj: ${name}` }).click();
  await expect(items).toHaveText([/Plecak, sztuk: 1/, /Notes, sztuk: 2/]);
  await expect(summary).toHaveText(['Produkty: 330 pkt', 'Dostawa: 0 pkt', 'Razem: 330 pkt']);
  await expect(page.getByText('Koszyk jest pusty')).toBeHidden();

  for (const name of ['Plecak', 'Notes', 'Notes'])
    await page.getByRole('button', { name: `Odejmij: ${name}` }).click();
  await expect(items).toHaveCount(0);
  await expect(summary).toHaveText(zeros);
  await expect(page.getByText('Koszyk jest pusty')).toBeVisible();
});
