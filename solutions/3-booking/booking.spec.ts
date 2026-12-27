import { expect, test, type Page } from '@playwright/test';

const valid = {
  'Imię i nazwisko': 'Anna Testowa',
  'E-mail': 'anna@example.com',
  'Liczba osób': '4',
};

// Wypełnia formularz poprawnymi danymi. W "changes" podajesz tylko to, co ma być inne.
async function book(page: Page, changes: Partial<typeof valid>) {
  await page.goto('/booking');
  for (const [label, value] of Object.entries({ ...valid, ...changes })) {
    await page.getByLabel(label).fill(value);
  }
  await page.getByRole('button', { name: 'Zarezerwuj' }).click();
}

for (const people of ['1', '12']) {
  test(`przyjmuje rezerwację, liczba osób: ${people}`, async ({ page }) => {
    await book(page, { 'Liczba osób': people });
    await expect(page.getByRole('status')).toHaveText(
      `Rezerwacja przyjęta. Liczba osób: ${people}`,
    );
  });
}

const wrongValues = [
  { label: 'Imię i nazwisko', value: '', error: 'Błąd: Wpisz imię i nazwisko' },
  {
    label: 'E-mail',
    value: 'anna.example.com',
    error: 'Błąd: Wpisz e-mail, na przykład anna@example.com',
  },
  { label: 'E-mail', value: 'anna@', error: 'Błąd: Wpisz e-mail, na przykład anna@example.com' },
  { label: 'Liczba osób', value: '0', error: 'Błąd: Wpisz liczbę od 1 do 12' },
  { label: 'Liczba osób', value: '13', error: 'Błąd: Wpisz liczbę od 1 do 12' },
];

for (const { label, value, error } of wrongValues) {
  test(`odrzuca pole "${label}" z wartością "${value}"`, async ({ page }) => {
    await book(page, { [label]: value });
    await expect(page.getByLabel(label)).toHaveAccessibleDescription(error);
    await expect(page.getByText('Błąd:')).toHaveCount(1);
    await expect(page.getByRole('status')).toBeEmpty();
  });
}
