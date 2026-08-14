import {test,expect,Locator} from "@playwright/test"


test("demo on pagination",async({page})=>{
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    
    let hasrowspage=true;
    let count=0;


    while(hasrowspage){
        const rows=await page.locator("#example tbody tr").all();
        for(const row of rows)
        {
           console.log(await row.innerText());
        } 

        const nexButton:Locator= page.locator("//button[contains(text(),'›')]");
        const isDisabled= await nexButton.getAttribute("class");

        if(isDisabled ?.includes('disabled')){
            hasrowspage=false;
        }else{
           await nexButton.click();
        }
         count++;
    }
// console.log("pages: ",count)





})


test("demo on pages",async({page})=>{
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    for (let i = 0; i < 4; i++) {
        await page.locator("#dt-length-0").selectOption({ index: i });
        const rows=await page.locator("#example tbody tr").count();   
        console.log(rows)
        await page.waitForTimeout(5000)
   }

})

test.only("demo on search box",async({page})=>{
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    const searchBox:Locator= page.locator("//input[@id='dt-search-0']")
    await searchBox.fill('Junior');
    const rows=await page.locator("#example tbody tr")   
    console.log("no of rows present",await rows.count())
    expect(await rows.innerText()).toContain("Junior");

})