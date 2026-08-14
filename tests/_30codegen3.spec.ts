import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['Moto G4'],
});

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptop');
  await page.locator('#ui-id-2').click();
  await page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' }).click();
  await expect(page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('14.1-inch Laptop');
  await page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' }).click();
});
// npx playwright codegen -o codegen3.spec.ts --device "Moto G4"