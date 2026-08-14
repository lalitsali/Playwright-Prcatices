import{test,expect,Locator} from "@playwright/test"
// 1. Auto-Retry Assertions

// Definition: Auto-retry assertions automatically wait until the expected condition is met before passing or timing out. 
// They are mainly used with locators, pages, and responses.

// 2. Non-Retry Assertions

// Definition: Non-retry assertions check a value immediately without waiting.
//  They are used with variables, strings, numbers, arrays, and objects.
test(" demo on auto watinig", async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/")
    
    //  1. Auto-Retry Assertions
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect(await page.locator("//strong[normalize-space()='Featured products']")).toHaveText("Featured products");

    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible()
    
    // 2. Non-Retry Assertions(excutes immediately, no retry)
  
    const title= await page.title();
    expect(title.includes('Demo Web Shop')).toBeTruthy();  // no auto retry

    const welcomeText= await page.locator("//h2[normalize-space()='Welcome to our store']").textContent()
    expect(welcomeText).toContain("Welcome")


    //3. negating macther
    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).not.toBeVisible()
    expect(welcomeText).not.toContain("Welcome")    


    


})