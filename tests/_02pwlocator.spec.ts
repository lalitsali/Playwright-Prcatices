// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).


import { test, expect } from '@playwright/test';

test('Practice getByTitle and getByTestId', async ({ page }) => {

await page.goto("http://127.0.0.1:5500/Playwright-Practice/JavaScript/practice.html");

    // getByTitle
    await expect(page.getByTitle("Playwright Official Website")).toBeVisible();

    await page.getByTitle("Submit Form").click();

    // getByTestId
    await page.getByTestId("username").fill("Lalit");

    await page.getByTestId("password").fill("lalit@123");

    await page.getByTestId("login-btn").click();
});