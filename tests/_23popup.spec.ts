import { test,Locator,expect,Page,chromium} from "@playwright/test";

test("handle popups ",async({browser})=>{ 

  const context=await browser.newContext();
  const page=await context.newPage();
  await page.goto("https://testautomationpractice.blogspot.com/")


//    multiple popups
//    page.waitForEvent('popup')
//    await page.locator("#PopUp").click()
 
    const [popup] =await Promise.all([  page.waitForEvent('popup'),  page.locator("#PopUp").click() ])

    await Promise.all([
    page.waitForEvent("popup"),
    page.locator("#PopUp").click()
]);

    const allPoupWindows=context.pages();//return array of pages
    console.log("number of pages/windows: ",allPoupWindows.length);

    const pages = context.pages();

    console.log("Total pages:", pages.length);

    // await popup.waitForLoadState();


    console.log(await allPoupWindows[0].url());  //returns url of mains page/parent https://testautomationpractice.blogspot.com/
    console.log(await allPoupWindows[1].url());//https://playwright.dev/
    console.log(await allPoupWindows[2].url());//https://www.selenium.dev/

     for(const pw of allPoupWindows){
        const title=await pw.title();
        if(title.includes("Playwright")){
         const btn= await pw.locator(".getStarted_Sjon")
         console.log(await btn.innerText());
         await btn.click();
         break;
        }
     }

    


})