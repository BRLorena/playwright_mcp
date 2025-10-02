import { test as base, BrowserContextOptions, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { ensureResultsDirs, defaultContextOptions } from './browserManager.ts';

// Ensure folders for screenshots/videos exist
ensureResultsDirs();

// Rely on timeouts configured in playwright.config.ts (timeout/actionTimeout).

// Extend the base test to include a `contextOptions` fixture (if needed)
type TestFixtures = {
  contextOptions: BrowserContextOptions;
};

export const test = base.extend<TestFixtures>({
  // Provide default context options (video + viewport + record HAR if needed)
  contextOptions: async ({}, use) => {
    await use(defaultContextOptions());
  },
});

// Simple hook: capture screenshot and page source on failure
test.afterEach(async ({ page }, testInfo) => {
  const failed = testInfo.status !== testInfo.expectedStatus;
  if (failed) {
    const outDir = path.join(process.cwd(), 'test-results', 'screenshots');
    await fs.promises.mkdir(outDir, { recursive: true });
    const screenshotPath = path.join(outDir, `${testInfo.title.replace(/[^a-z0-9\-]+/gi, '_')}.png`);
    try {
      await page.screenshot({ path: screenshotPath, fullPage: true });
      testInfo.attachments.push({ name: 'screenshot', contentType: 'image/png', path: screenshotPath });
    } catch (err) {
      // ignore screenshot errors
    }

    // Save page HTML
    try {
      const html = await page.content();
      const htmlPath = path.join(process.cwd(), 'test-results', 'page-source', `${testInfo.title.replace(/[^a-z0-9\-]+/gi, '_')}.html`);
      await fs.promises.mkdir(path.dirname(htmlPath), { recursive: true });
      await fs.promises.writeFile(htmlPath, html, 'utf8');
      testInfo.attachments.push({ name: 'page-source', contentType: 'text/html', path: htmlPath });
    } catch (err) {
      // ignore
    }

    // Attempt to save and attach the recorded video for failures only.
    try {
      const video = page.video ? page.video() : null;
      if (video) {
        const videosDir = path.join(process.cwd(), 'test-results', 'videos');
        await fs.promises.mkdir(videosDir, { recursive: true });
        const videoPath = path.join(videosDir, `${testInfo.title.replace(/[^a-z0-9\-]+/gi, '_')}.webm`);
        // Timebox the save operation so it cannot block the afterEach hook indefinitely.
        const savePromise = (async () => {
          // @ts-ignore: saveAs is part of Playwright's Video API
          await video.saveAs(videoPath);
          return true;
        })();
        const timeout = new Promise(resolve => setTimeout(() => resolve(false), 5000));
        const saved = await Promise.race([savePromise, timeout]) as boolean;
        if (saved) {
          testInfo.attachments.push({ name: 'video', contentType: 'video/webm', path: videoPath });
        } else {
          // if saving timed out, don't block the test result; optionally log to stdout
          // console.warn(`video.saveAs timed out for ${testInfo.title}`);
        }
      }
    } catch (err) {
      // ignore video save errors
    }
  }
});

export { expect };