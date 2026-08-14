import {test,expect,Locator} from "@playwright/test"


//dynamic/Austo suggestion drop down(opetion keeps change dynamicaly)
// hidden dropdown


test("Bootsrtap hidden dropdown",async({page})=>{
   
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // login step

    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.locator("button[type='submit']").click();
    
    // click on PIM
    await page.getByText("PIM").click();
    
    await page.locator("form i").nth(2).click();
    // await page.waitForTimeout(12000);
    
    // capture all the option from dropdown and count
    const opetion:Locator=page.locator("div[role='option'] span");
    const count=await opetion.count();
    console.log(count);
console.log("printing all auto suggestion..........")

  // print all suggested all option in the console
  for(let i=0;i<count;i++)
  {
        console.log(i+"th option : "+ await opetion.nth(i).innerText());
  }
    // print all option 

// select/click on option
for (let i = 0; i < count; i++) {
    const text= await opetion.nth(i).innerText();
    if(text==="Software QAEngineer1"){
       await opetion.nth(i).click();
       console.log("it works")
       break
    }
}



// await page.waitForTimeout(5000);


})
