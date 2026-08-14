import { test, expect } from "@playwright/test";
import fs from "fs";

//reading data from the json
const jsonPath = "../testdata/data.json";
const loginTestData: any = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

test.describe("login test", () => {
  for (const [email, password, validates] of loginTestData) {
    test(`login for ${email} ${password} and ${validates}`, async ({
      page,
    }) => {
      await page.goto("https://demowebshop.tricentis.com");
      await page.locator(".ico-login").click();
      await page.locator("#Email").fill(email);
      await page.locator("#Password").fill(password);
      await page.locator("input[value='Log in']").click();

      if (validates == "valid") {
        await expect(page.locator(".ico-logout")).toBeVisible();
        await page.waitForTimeout(5000);
      } else {
        await expect(
          page.locator("div[class='validation-summary-errors'] ul li")
        ).toHaveText("No customer account found");
        await page.waitForTimeout(5000);
        await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
      }
    });
  }
});
