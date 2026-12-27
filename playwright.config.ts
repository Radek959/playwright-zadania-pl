import { defineConfig, devices } from '@playwright/test';

// Dwie wersje tej samej aplikacji: poprawna i z celowym błędem.
// Drugą włącza polecenie "npm run check", więc nie musisz tu nic zmieniać.
const correct = 'http://127.0.0.1:3210';
const broken = 'http://127.0.0.1:3211';

export default defineConfig({
  // Początek adresu. Dzięki niemu w teście wystarczy page.goto('/orders').
  use: {
    baseURL: process.env.APP_VERSION === 'broken' ? broken : correct,
    // Po nieudanym teście w raporcie jest ślad: każdy krok i stan strony.
    trace: 'retain-on-failure',
  },

  // Playwright sam uruchamia aplikację przed testami i zamyka ją po testach.
  webServer: {
    command: 'node app/server.mjs',
    url: `${correct}/version.js`,
    reuseExistingServer: !process.env.CI,
  },

  // Lista wyników w terminalu i raport, który otwiera "npm run report".
  reporter: [['list'], ['html', { open: 'never' }]],

  // Dwie grupy testów, obie w jednej przeglądarce.
  projects: [
    { name: 'example', testDir: 'example', use: { ...devices['Desktop Chrome'] } },
    { name: 'tasks', testDir: 'tasks', use: { ...devices['Desktop Chrome'] } },
  ],
});
