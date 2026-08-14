import{test,expect,Locator} from "@playwright/test";

test("Demo on Xptha Axes", async({page})=>{
 test.setTimeout(60000);
   await page.goto("https://www.w3schools.com/html/html_tables.asp");
   
   //1. self axis - select <td> element that contains "Germany"
    
     const germanyCell:Locator= await page.locator("//td[text()='Germany']/self::td");
     await expect(germanyCell).toHaveText("Germany");
   
 //2. parent axis -get parent <tr> of the 'Germany' Cell

     const parentRow:Locator= await page.locator("//td[text()='Germany']/parent::tr");
     await expect(parentRow).toContainText("Maria Anders");
    //    await expect(parentRow).toContainText("Alfreds Futterkiste Maria Anders");
    //    console.log(await parentRow.textContent())

 //3. child axis -get all <td> of the second <tr>'in the table
      const childRow = page.locator("//table[@class='ws-table-all']//tr[2]/child::td"); //return multiple elemnts

        await expect(childRow).toHaveText([
            "Alfreds Futterkiste",
            "Maria Anders",
            "Germany"
        ]);

 //4. ancestor axis -get ancestor <table> of the "germany" cell
       const table:Locator=page.locator("//td[text()='Germany']/ancestor::table")
       await expect(table).toHaveAttribute('id','customers');

 
 //5. descendent axis
       const alltD:Locator=page.locator("//table[@id='customers']//descendant::td")
       await expect(alltD).toHaveCount(18);


 //6. Following axes -Selects all elements that appear after the current node in the HTML document.
    // It is not limited to sibling elements; it can match any following element in the document.

       const followcell:Locator=page.locator("//td[normalize-space()='Germany']/following::td[1]");
       await expect(followcell).toHaveText("Centro comercial Moctezuma");


//7.Following sibling axes- Get <td> to the right of 'germany'
    const rightsibling:Locator=page.locator("//td[normalize-space()='Germany']/following-sibling::td[1]");
       await expect(rightsibling).toHaveCount(0);



//8. preceding axis - get the <td> nust before "Germany"
   const precedingCell:Locator=page.locator("//td[text()='Germany']/preceding::td[1]");
       await expect(precedingCell).toHaveText("Maria Anders");


  //9. preceding-sibling axis - get the <td> nust before "Germany"
   const leftsibling:Locator=page.locator("//td[text()='Germany']/preceding-sibling::td");
       await expect(leftsibling).toHaveCount(2);

       await expect(leftsibling.nth(0)).toHaveText("Alfreds Futterkiste");
       await expect(leftsibling.nth(18)).toHaveText("Maria Anders");

})