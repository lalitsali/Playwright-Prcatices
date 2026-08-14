import {test,expect} from "@playwright/test"



 test.beforeEach('launching app',async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/") 
})

 

        test("logotest",async({page})=>{
             await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible()
        })  

        test("title Test ",async({page})=>{
              expect(await page.title()).toContain("Demo Web Shop")
        })

        test ("search Test",async({page})=>{
            page.locator("//input[@id='small-searchterms']").fill("laptop")
            page.locator("//input[@value='Search']").click()
            await expect.soft(
                    page.locator("h2.product-title").first()
                    ).toContainText("laptop", {
                    ignoreCase: true,
            });


})