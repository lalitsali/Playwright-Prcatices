import { test, expect } from "@playwright/test";

test("demo on screenshot", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  const timestamp = Date.now();
   // page screenshort
  // await page.screenshot({path:"screenshort/homepage"+timestamp+".png"});

  //full page screenshort
  // await page.screenshot({path:"screenshort/homepage"+timestamp+".png",fullPage:true});
  
  // screnshort of element
  // const logo=await page.locator("//img[@alt='Tricentis Demo Web Shop']")
  // await logo.screenshot({path:"screenshort/logo"+timestamp+".png"})

  // screnshort of section 
   const section=await page.locator(".product-grid.home-page-product-grid")
  await section.screenshot({path:"screenshort/section"+timestamp+".png"})
});


test.only("demo on screenshot-2", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptop');
  await page.locator('#ui-id-2').click();
  await page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' }).click();
  await expect(page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('14.1-inch Laptop');
  await page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' }).click();
});