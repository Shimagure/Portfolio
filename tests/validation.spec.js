import { test, expect } from '@playwright/test';
import * as fs from 'fs';

test.describe('Portfolio P2B Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');
  });

  test('Functional Checks', async ({ page }) => {
    // Header Navigation
    await expect(page.locator('.nav')).toBeVisible();

    // Hero Content
    await expect(page.locator('h1')).toHaveText('Wilson D.C. Chiquito');
    const portrait = page.locator('.hero-portrait');
    await expect(portrait).toBeVisible();
    await expect(portrait).toHaveAttribute('src', '/images/profile-portrait.jpg');

    // Resume Link
    const resumeLink = page.locator('a[download="Wilson-Chiquito-Resume.pdf"]');
    await expect(resumeLink).toHaveAttribute('href', '/Chiquito-Wilson-DC_Resume.pdf');

    // QA Showcase
    const qaImg = page.locator('.qa-showcase-img');
    await expect(qaImg).toBeVisible();
    await expect(qaImg).toHaveAttribute('src', '/images/qa-system-demo.png');

    // Footer
    await expect(page.locator('footer')).toContainText('Wilson D.C. Chiquito');
  });

  const viewports = [
    { name: 'Small mobile', width: 320, height: 720 },
    { name: 'Mobile', width: 375, height: 812 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Small desktop', width: 1024, height: 768 },
    { name: 'Desktop', width: 1280, height: 800 },
    { name: 'Large desktop', width: 1440, height: 900 }
  ];

  for (const vp of viewports) {
    test(`Responsive Check: ${vp.name}`, async ({ page }) => {
      await page.setViewportSize(vp);
      // Check horizontal overflow
      const isScrollable = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(isScrollable, `Horizontal overflow detected at ${vp.width}px`).toBe(false);

      // Screenshot
      // Ensure directory exists first
      if (!fs.existsSync('tests/screenshots')) {
        fs.mkdirSync('tests/screenshots', { recursive: true });
      }
      await page.screenshot({ path: `tests/screenshots/${vp.name.replace(/\s+/g, '-')}.png` });
    });
  }
});
