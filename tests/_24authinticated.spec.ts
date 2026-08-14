import{test,Locator,expect} from "@playwright/test"

test("demo on authinticated pop up",async({browser})=>{

  const context=await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});
  const page=await context.newPage();



   
  /*


  //   https://the-internet.herokuapp.com/basic_auth
// https://username:password@the-internet.herokuapp.com/basic_auth

//approach 1: directly pass login along with url
//   await page.goto("https://the-internet.herokuapp.com/basic_auth")
  await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth")

  await page.waitForLoadState()
  console.log(await page.innerText("div[class='example'] p"));
  
  */
//approach 2: directly pass login along with browser context
  await page.goto("https://the-internet.herokuapp.com/basic_auth")

  await page.waitForLoadState()
  console.log(await page.innerText("div[class='example'] p"));
    


})