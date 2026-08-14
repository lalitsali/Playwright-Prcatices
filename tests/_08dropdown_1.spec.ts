import {test,expect,Locator} from"@playwright/test"
// Demo on Dropdown part-1

test(("Single select dropdown "),async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    // 1) select option from the dropdown(4 ways)

        // await page.locator("//select[@id='country']").selectOption("India");   //visible text
        // await page.locator('#country').selectOption({value:'usa'})   // by using value attribute
        // await page.locator("//select[@class='form-control'][@id='country']").selectOption({label:'India'})  // by using label
        await page.locator("//select[@class='form-control'][@id='country']").selectOption({index:3})  // by using label
    // 2) check number of option in the dropdown(count)
        const dropdownOption:Locator=await page.locator("//select[@class='form-control'][@id='country']/option")
        await expect(dropdownOption).toHaveCount(10);

    //3) chceck option present in dropdown    
    //    console.log(await dropdownOption.allTextContents());
        const optiontext:string[]=await dropdownOption.allTextContents()
        const value="United States";
    //    for (const element of optiontext) {
    //     if(value==element.trim()){
    //         console.log("option is present: "+element)
    //         break
    //     }
    //    }
       // other approaches
        // const optionText = await dropdownOption.allTextContents();
        // expect(optionText.some(option => option.trim() === "United States")).toBe(true);
        // array.some(element => condition)

     //4) print dropdown option
       for (const element of optiontext) {
    
            console.log("option is present: "+element)
            
       }




        // await page.waitForTimeout(5000);
})
