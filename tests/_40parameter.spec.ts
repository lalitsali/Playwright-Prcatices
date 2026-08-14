import {test,expect} from "@playwright/test"

const loginTestData:string[][]=[
    ["nill123@gmail.com","123456","valid"],
    ["nill1234@gmail.com","123456","invalid"],
    ["nill1235@gmail.com","123456","invalid"],
    ["","","invalid"]


]

for(const [email,password,validates] of loginTestData){

    test.describe("login test",async()=>{
  test(`login for ${email} ${password} and ${validates}`, async({page})=>{
        await page.goto("https://demowebshop.tricentis.com")
        await page.locator(".ico-login").click()
        await page.locator("#Email").fill(email)
        await page.locator("#Password").fill(password)
        await page.locator("input[value='Log in']").click()

        if(validates=="valid"){
         expect(page.locator(".ico-logout")).toBeVisible()
         await page.waitForTimeout(5000)
        }else{
         expect(page.locator("div[class='validation-summary-errors'] ul li")).toHaveText("No customer account found")  
         await page.waitForTimeout(5000)
         await expect(page).toHaveURL("https://demowebshop.tricentis.com")
  
        }




  })
})

}

 