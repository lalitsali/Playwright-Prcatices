import { test, expect } from "@playwright/test";
import fs from "fs";
import * as XLSX from 'xlsx'
//reading data from the xsl
// file-->workbook-->sheets--->row & cloumns
const excelPath = "../testdata/data3.xlsx";
const workbook=XLSX.readFile(excelPath)
const sheetsNames=workbook.SheetNames[0];
const woeksheet=workbook.Sheets[sheetsNames]

//convert sheet into json
const loginTestData=XLSX.utils.sheet_to_json(woeksheet).filter((row: any) => row.email).filter((row: any) => row.email);

  for (const {email, password, status} of loginTestData) {
    test(`login for ${email} ${password} and ${status}`, async ({
      page,
    }) => {
      await page.goto("https://demowebshop.tricentis.com");
      await page.locator(".ico-login").click();
      await page.locator("#Email").fill(email);
      await page.locator("#Password").fill(password.toString());
      await page.locator("input[value='Log in']").click();

      if (status == "valid") {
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
