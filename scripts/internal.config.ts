import { defineConfig } from '@playwright/test';
import base from '../playwright.config';

// For "npm run solutions" and "npm run test:app". Separate from the main configuration, so the UI
// mode never shows a reader the solutions.
export default defineConfig({
  ...base,
  forbidOnly: true,
  reporter: 'list',
  outputDir: '../test-results/internal',
  webServer: { ...base.webServer, cwd: '..' } as typeof base.webServer,
  projects: [
    { name: 'app', testDir: '../app/tests', use: base.projects?.[0]?.use },
    { name: 'solutions', testDir: '../solutions', use: base.projects?.[0]?.use },
  ],
});
