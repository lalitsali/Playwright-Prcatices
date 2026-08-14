import{test,expect,Locator} from "@playwright/test"
//Auto-waiting is a built-in Playwright feature that automatically waits for elements to be ready before performing an action.
//  This means you usually don't need to add manual waits like sleep() or setTimeout().

test(" demo on auto watinig", async({page})=>{

    test.setTimeout(60000)  // 60 sec, for test
    //test.slow()  // default takes 90 sec for timeouts
    // expect :{timeout:60000} // 60 sec, for assertion

    await page.goto("https://demowebshop.tricentis.com/")
    
    // Assertion- Auto wait works
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/",{timeout:8000});
    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible({timeout:60000})

    // Action- Auto wait works
    await page.locator("//input[@id='small-searchterms']").fill("laptop",{ force: true }) // force: true-->Playwright skips the non-essential actionability checks, especially checking whether the element can actually receive the click
    await page.locator("//input[@value='Search']").click({ force: true })





})