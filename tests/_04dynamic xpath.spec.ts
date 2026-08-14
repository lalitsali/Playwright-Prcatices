import { test, expect } from "@playwright/test";

test("Handle Dynamic Button", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    let button = page.locator("//button[@name='start' or @name='stop']");

    for (let i = 0; i < 6; i++) {

        console.log(await button.innerText());

        await button.click();

        await page.waitForTimeout(1000);
    }
});


// using css


test("Dynamic Button 3", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const button = page.locator("button[name='start'], button[name='stop']");

    for (let i = 0; i < 6; i++) {
        console.log(await button.innerText());
        await button.click();
        await page.waitForTimeout(1000);
    }
});

// using playwright specific locator

test("Dynamic Button", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const button = page.getByRole("button", { name: /START|STOP/i });

    for (let i = 0; i < 6; i++) {
        console.log(await button.innerText());

        await button.click();

        await page.waitForTimeout(1000);
    }
    
});