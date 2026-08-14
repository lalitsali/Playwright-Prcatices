import {test,Locator,expect} from "@playwright/test"

test(" demo", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");

   const products:Locator= page.locator("//h2[@class='product-title']");//6
    const count=await products.count();
/* 
   //1) innerText() vs textContent()

    console.log(await products.nth(1).innerText());  // 14.1-inch Laptop
    console.log(await products.nth(1).textContent()); //            14.1-inch Laptop
   

    for (let i = 0; i < count; i++) {
    //    const items:string = await products.nth(i).innerText();
    //    console.log(items);


    //    const items2:any =await products.nth(i).textContent();
    //    console.log(items2);

     const items2:any =await products.nth(i).textContent();
       console.log(items2?.trim());
        
    }

*/

/*
   //2) allInnerText() vs allTextContents()
   console.log("******* allInnerText() vs allTextContent()********")
    
   const arryproducts:string[]=await products.allInnerTexts();
    console.log(arryproducts)

    const arryproducts2:string[]=await products.allTextContents();
    console.log(arryproducts2)

    const trimproduct:string[]=arryproducts2.map(text=>text.trim())
    console.log(trimproduct)
*/



//3) all()--> return array of locator

const productsLocator:Locator[]= await products.all();
console.log(productsLocator)

// console.log(await productsLocator[2].innerText());

for (let productloca of productsLocator) 
{
   console.log(await productloca.innerText())    
    
}




})