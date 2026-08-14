import {test,Locator,expect} from "@playwright/test"

test ("demo on static table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator= await page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();
    
    // count row number of table
     const countrow:Locator=await table.locator("tr");
     const rowcount=await countrow.count();  //7
     await expect(rowcount).toBe(7)
      console.log(rowcount)

    // count no of header/cloumns  
     const countCol:Locator=await countrow.locator("th"); //-->chaining locator
     const colcount=await countCol.count();   //4
     await expect(colcount).toBe(4)
      console.log(colcount)

      // get seconfd row of data
      const seconddRow=await page.locator("table[name='BookTable'] tbody tr").nth(1);
      console.log(await seconddRow.innerText()) //Learn Selenium  Amit    Selenium        300
    //   await expect(seconddRow).toContainText("Selenium")

      // read all data from second row 
     /** for (let i = 2; i <rowcount; i++) {
        const  cells=countrow.nth(i).locator("td")
        for (let j = 0; j < colcount; j++) {
           console.log(await cells.nth(j).innerText())
        }
        
      } */
        const allRow=await countrow.all();

        for(let  data of allRow.slice(1)){
            const column=await data.locator('td').allInnerTexts();
            console.log(column.join('\t'))
        }

    // print book name author is 'Mukesh'

    const mukeshbook:string[]=[];
    console.log("---------book written by mukesh-----------")
    for(let  data of allRow.slice(1)){// slice--> skip 1 row then start
            const cell=await data.locator('td').allInnerTexts();
            const author=cell[1]
            const book=cell[0]
            if(author=="Mukesh")
            {
                console.log(`${author}\t ${book}`)   
                mukeshbook.push(book);  
            }
           
        }
    console.log("count of book  "+mukeshbook.length)
    expect(mukeshbook).toHaveLength(2)  // asserion


    // calculate all book price
    console.log("---------sum of book prices-----------")
    let sum=0;
    for(let  data of allRow.slice(1)){// slice--> skip 1 row then start
            const cell=await data.locator('td').allInnerTexts();
            const price=cell[3]
            sum=sum+ Number (price);
           
        }

          console.log("prices of book: "+sum)
          expect(sum).toBe(7100);


})
