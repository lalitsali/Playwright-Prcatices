import { test, expect } from '@playwright/test';

test('Allure Demo', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});