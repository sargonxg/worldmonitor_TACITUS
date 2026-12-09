// SPDX-License-Identifier: AGPL-3.0-only
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tacitus-tests/browser',
  fullyParallel: false,
  workers: 1,
  timeout: 30_000,
  use: { browserName: 'chromium', baseURL: 'http://127.0.0.1:8765', acceptDownloads: true },
  webServer: {
    command: 'python3 -m http.server 8765 --bind 127.0.0.1 --directory public',
    url: 'http://127.0.0.1:8765/tacitus/index.html',
    reuseExistingServer: false,
    timeout: 15_000,
  },
});
