import {test,expect,Locator} from "@playwright/test"


//dynamic/Austo suggestion drop down(opetion keeps change dynamicaly)
// hidden dropdown


test("Auto Suggest dropdown",async({page})=>{
   await page.goto("https://www.flipkart.com/");
   
   await page.locator("form[class='lilxh_ header-form-search'] input[placeholder='Search for Products, Brands and More']").fill("smart");
  // get all the suggested options--> ctrl+shift+p on dom --> emulated focus page
  await page.waitForTimeout(10000);
  const option:Locator=page.locator("ul>li");
  const count=await option.count();
  console.log(count); //8
//   console.log("5th option : "+ await option.nth(5).innerText());

  console.log("printing all auto suggestion..........")

  // print all suggested all option in the console
  for(let i=0;i<count;i++)
  {
        console.log(i+"th option : "+ await option.nth(i).innerText());
        

  }

  // select/ click on the smartphone option

 for(let i=0;i<count;i++)
  {
       const text= await option.nth(i).innerText();
       if(text=="smart phones"){
          await option.nth(i).locator("a").click();
         break;
       }

  }
//   await page.waitForTimeout(8000);


})

// demo 2

test.only("Auto demo Suggest dropdown", async ({ page }) => {

    await page.goto("https://www.flipkart.com/");

    // Search box
    const searchBox = page.locator("input[name='q']").first();
    await searchBox.fill("smart");
 await page.waitForTimeout(5000);
    // Wait for suggestions to appear
const suggestions = page.locator("ul li a:visible");
    // await expect(suggestions.first()).toBeVisible();

    const count = await suggestions.count();

    console.log("Total Suggestions: " + count);

    // Print all suggestions
    for (let i = 0; i < count; i++) {

        const text = (await suggestions.nth(i).innerText()).trim();

        console.log(`${i + 1}. ${text}`);
    }

    // Click the required suggestion
    for (let i = 0; i < count; i++) {

        const text = (await suggestions.nth(i).innerText()).trim();

        if (text.toLowerCase().includes("smart phones")) {

            console.log("Clicking: " + text);

            await suggestions.nth(i).click();

            break;
        }
    }

    await page.waitForTimeout(5000);
});