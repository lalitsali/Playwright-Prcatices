import { test, expect } from "@playwright/test";
import fs from "fs";
import {parse} from 'csv-parse/sync'

//reading data from the csv
const csvPath = "../testdata/data2.csv";
const fileContent = fs.readFileSync(csvPath, "utf-8");

const records=parse(fileContent,{columns:true,skip_empty_lines:true})

test.describe("login test", async() => {
  for (const data of records) {
    test(`login test:  "${data.email}" "${data.password}" and "${data.status}" `, async ({
      page
    }) => {
      await page.goto("https://demowebshop.tricentis.com");
      await page.locator(".ico-login").click();
      await page.locator("#Email").fill(data.email);
      await page.locator("#Password").fill(data.password);
      await page.locator("input[value='Log in']").click();

      if (data.status == "valid") {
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
