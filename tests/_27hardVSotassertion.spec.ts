import{test,Locator,expect} from "@playwright/test"

test("assertion hard vs soft",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    //hard assertion- if one assertion failed rest of staement not to be excuted
    /*
    await expect(page).toHaveTitle('Demo Web Shop2') // failed
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
     
    const logo=await page.locator("//img[@alt='Tricentis Demo Web Shop']")
    await expect(logo).toBeVisible()
    */
    //soft assertion- if one assertion failed rest of staement will be excuted

    await expect.soft(page).toHaveTitle('Demo Web Shop2')
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com/')
     
    const logo=await page.locator("//img[@alt='Tricentis Demo Web Shop']")
    await expect.soft(logo).toBeVisible()

})