import{test,expect} from  "@playwright/test"

test("demo on flaky test",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptop');
  await page.locator('#ui-id-2 ').click();
  await page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' }).click();
  await expect(page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('14.1-inch Laptop');
  await page.waitForTimeout(5000)

  await page.getByRole('img', { name: 'Picture of 14.1-inch Laptop' }).click();

})