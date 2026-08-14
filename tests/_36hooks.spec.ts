/*
open app-->beforeAll()
login  --> beforeach()
  find product-->test
logout -->afterEach()

login  --> beforeach()
  add to cart product -->test
logout  -->afterEach()

close app--> afterAll()

*/


import {test,expect,Page} from "@playwright/test"

let page:Page
test.beforeAll("open app",async({browser})=>{

page=await browser.newPage();
await page.goto("https://www.demoblaze.com/")

})

test.afterAll("close app",async()=>{
    await page.close()
})


test.beforeEach('login in webapp',async({})=>{
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("admin")
    await page.locator("#loginpassword").fill("admin")
    await page.locator("button[onclick='logIn()']").click()
    await page.waitForTimeout(5000)
})

test.afterEach('logout from webapp',async({})=>{
    await page.locator("#logout2").click()
})

test("find no of product",async()=>{
  const products=await page.locator(".hrefch")
  const count=await products.count();
  console.log("no of products",count)
  await expect(products).toHaveCount(9);
})

test("Add products to cart",async()=>{

    await page.locator("(//h4[@class='card-title'])[2]").click()

    //handle alert before click
    page.on("dialog", async (dialog) => {
    console.log(dialog.message());

    // Click OK
    await dialog.accept();

    // OR Click Cancel
    // await dialog.dismiss();
  });

await page.locator(".btn.btn-success.btn-lg").click()

})