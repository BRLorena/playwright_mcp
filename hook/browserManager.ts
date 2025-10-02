import { BrowserContextOptions, devices } from '@playwright/test';
import path from 'path';
import fs from 'fs';

export function ensureResultsDirs() {
  const base = path.join(process.cwd(), 'test-results');
  const dirs = [base, path.join(base, 'videos'), path.join(base, 'screenshots'), path.join(base, 'page-source')];
  for (const d of dirs) {
    try {
      fs.mkdirSync(d, { recursive: true });
    } catch (err) {
      // ignore
    }
  }
}

export function defaultContextOptions(): BrowserContextOptions {
  const base = path.join(process.cwd(), 'test-results');
  return {
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: path.join(base, 'videos') },
    // You can also set userAgent or locale here
    // userAgent: 'playwright-mcp-agent/1.0',
  };
}

export function chromiumOptionsForCI(): BrowserContextOptions {
  return {
    ...defaultContextOptions(),
    ...devices['Desktop Chrome'],
  };
}