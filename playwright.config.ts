// Tests de navegador (tests/e2e/). Sirven dist/ con `astro preview`, así que antes hay que compilar:
//   npm run check          (build + comprobaciones estáticas)
//   npm run test:browser   (este archivo)
// Navegador: en CI, el Chromium de Playwright (`npx playwright install --with-deps chromium`); en local, el Google
// Chrome instalado (sin descargar nada). PW_CHANNEL fuerza uno u otro (p. ej. PW_CHANNEL=chromium).
import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PW_PORT ?? 4329);
const channel = process.env.PW_CHANNEL ?? (process.env.CI ? undefined : 'chrome');
const browser = channel && channel !== 'chromium' ? { channel } : {};

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop-1920', use: { ...devices['Desktop Chrome'], ...browser, viewport: { width: 1920, height: 1080 } } },
    { name: 'desktop-1440', use: { ...devices['Desktop Chrome'], ...browser, viewport: { width: 1440, height: 900 } } },
    {
      name: 'mobile-390',
      use: { ...devices['Desktop Chrome'], ...browser, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    },
  ],
  webServer: {
    command: `npx astro preview --host 127.0.0.1 --port ${PORT} --ignore-lock`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
