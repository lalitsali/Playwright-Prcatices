
/*Locators are the central piece of Playwright's auto-waiting and retry-ability. In a nutshell,
 locators represent a way to find element(s) on the page at any moment. A locator can be created
  with the page.locator(selector[, options]) method.*/







import{test,expect,Locator} from "@playwright/test";

test("Demo On Xptah",async({page})=>{

        await page.goto("https://demowebshop.tricentis.com/");

        //1. Absolute xpath
         const absolutelogo:Locator = page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
         await expect(absolutelogo).toBeVisible();

        //2. Relative xpath
         const relativelogo:Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
         await expect(relativelogo).toBeVisible();

        //3. contains()

         const product:Locator= page.locator("//h2/a[contains(@href,'computer')]");
         const countProducts:number=await product.count();
         console.log("computer related "+countProducts)  //4
         expect(countProducts).toBeGreaterThan(3);

        //  console.log(await contai.textContent());  //error: strict mode voilation
         console.log(await product.first().textContent());
         console.log(await product.last().textContent());
         console.log(await product.nth(2).textContent());

         for (let index = 0; index < countProducts; index++) {
         console.log("product "+(index+1) +" "+await product.nth(index).textContent());
            
         }
         let productTitles:string[] = await product.allTextContents();

         for(let pt of productTitles){
             console.log(pt)
         }


        //4. start-with()
         const buldinproduct:Locator= page.locator("//h2/a[starts-with(@href,'/build')]");
         const countbuldin:number=await buldinproduct.count();
         console.log(countbuldin);

         //5. text() or ' . '
         const reginl:Locator = page.locator("//a[text()='Register']");
         await expect(reginl).toBeVisible();

         // last()
         const linklast:Locator = await page.locator("//div[@class='column follow-us']/ul/li[last()]");
         console.log(await linklast.innerText())
         await expect(linklast).toBeVisible();

         // position
         const link:Locator = await page.locator("//div[@class='column follow-us']/ul/li[position()=2]");
         console.log(await link.innerText())
         await expect(link).toBeVisible();




})