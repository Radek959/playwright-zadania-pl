import { defineConfig, devices } from '@playwright/test';

// Adres poprawnej wersji aplikacji. Polecenie "npm run check" uruchamia po kolei obie wersje,
// zawsze pod drugim adresem. Nie musisz tu nic zmieniać.
const isCheck = Boolean(process.env.APP_VERSION);
const appUrl = isCheck ? 'http://127.0.0.1:3212' : 'http://127.0.0.1:3210';

export default defineConfig({
  // Początek adresu. Dzięki niemu w teście wystarczy page.goto('/orders').
  use: {
    baseURL: appUrl,
    // Po nieudanym teście w raporcie jest ślad: każdy krok i stan strony.
    trace: 'retain-on-failure',
  },

  // Playwright sam uruchamia aplikację przed testami i zamyka ją po testach.
  webServer: {
    command: 'node app/server.mjs',
    url: `${appUrl}/version.js`,
    reuseExistingServer: !process.env.CI && !isCheck,
  },

  // Lista wyników w terminalu i raport, który otwiera "npm run report".
  reporter: [['list'], ['html', { open: 'never' }]],

  // Dwie grupy testów, obie w jednej przeglądarce.
  projects: [
    { name: 'example', testDir: 'example', use: { ...devices['Desktop Chrome'] } },
    { name: 'tasks', testDir: 'tasks', use: { ...devices['Desktop Chrome'] } },
  ],
});
