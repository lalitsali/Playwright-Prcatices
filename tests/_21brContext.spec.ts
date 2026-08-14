import { test,Locator ,expect,Page,chromium} from "@playwright/test";

// browser-->context-->pages

// browser--> chromium,firefox,opera,edge

// context---> we can have multiple contexts for multipleuser/apps for the same browse/
// provide a way to operate multiple indepedent browser session

//page---->  new   tab,Window,Popup



test("demo on browser context",async({})=>{
    
    const browser=await chromium.launch(); // create browser
    const context=await browser.newContext();  // create context

    // craete 2 pages
    const page1=await context.newPage();
    const page2=await context.newPage();
    console.log("no of pages: ",context.pages().length);
    
    await page1.goto("https://playwright.dev/docs/intro")
    expect(page1).toHaveTitle("Installation | Playwright")

    await page2.goto("https://www.selenium.dev/")
    expect(page2).toHaveTitle("Selenium")

    await page1.waitForTimeout(5000)
    await page2.waitForTimeout(5000)



    })