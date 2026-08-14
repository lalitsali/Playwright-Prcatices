import {test,expect,Locator, Selectors} from "@playwright/test"

test(("multiselcted dropdown"),async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    //1) select option from the dropdown(4 ways)
    const multiselect:Locator= page.locator("//select[@id='colors']");
        // await multiselect.scrollIntoViewIfNeeded(); // scroll down website
        // await multiselect.selectOption(['Red','Blue','Green',]); //using visible text
        // multiselect.selectOption(['red','blue','green',]);   //using value attribute
        // await multiselect.selectOption([ {label:'Red'},{label:'Green'},{label:'Blue'} ]);   //using label
        // await multiselect.selectOption([ {index:0},{index:2},{index:3} ]);   //using index
        
    //2) check number of option in the dropdown(count)
      const dropdwonoptions:Locator = await page.locator("//select[@id='colors']/option");
      await expect(dropdwonoptions).toHaveCount(7);
        
    //3) chceck option present in dropdown    
        const present:string[]=await dropdwonoptions.allInnerTexts();
            expect(
                present.some(option => option.trim() === "Red")
            ).toBe(true);

            expect(
                present.some(option => option.trim() === "Green")
            ).toBe(true);
     //4) print dropdown option
      for(const element of present){
            console.log(element.trim())
        }

        // await page.waitForTimeout(5000);


})