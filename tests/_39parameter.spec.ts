import {test,expect} from "@playwright/test"

// testdata
const searchItems:string[]=['laptop','gift card','smartphone','monitor']
/*
for (const items of searchItems) {
test(`Search for ${items}`, async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator("//input[@id='small-searchterms']").fill(items)
    await page.locator("input[value='Search']").click()
    await expect(page.locator(".search-results")).toContainText(items, {
      ignoreCase: true,
    });
}) 
}
*/

//using foreach function
/*
searchItems.forEach((items)=>{
    test(`Search for ${items}`, async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator("//input[@id='small-searchterms']").fill(items)
    await page.locator("input[value='Search']").click()
    await expect(page.locator(".search-results")).toContainText(items, {
      ignoreCase: true,
    });
})
})
*/

//describe
test.describe("searching items",async()=>{
    searchItems.forEach((items)=>{
    test(`Search for ${items}`, async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator("//input[@id='small-searchterms']").fill(items)
    await page.locator("input[value='Search']").click()
    await expect(page.locator(".search-results")).toContainText(items, {
      ignoreCase: true,
      });
    })
  })
})