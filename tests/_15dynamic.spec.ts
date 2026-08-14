import { test,Locator,expect } from "@playwright/test";

test("handle dynamic table",async({page})=>{
await page.goto("https://practice.expandtesting.com/dynamic-table")

const table:Locator=page.locator("table.table tbody");
await expect(table).toBeVisible;

// select all row and then find number of rows
const rows:Locator[]=await table.locator("tr").all();
console.log("number of rows in a tbale", rows.length);
expect(rows).toHaveLength(4)

//  step 1: for chrome  process get value of CPU load
// read each row to checvk chrome presence

let cpuLoad='';
for( const row of rows)
{
    const processName:String=await row.locator("td").nth(0).innerText();
    
    if(processName=="Chrome"){
    cpuLoad=await row.locator('td:has-text("%")').innerText(); // (or) // cpuLoad=await row.locator("td",{hasText:'%'}).innerText();
    console.log("cpu load of chrome",cpuLoad);
    break;
    
    }

}

const result:String=await page.locator("p#chrome-cpu").innerText();
if(result.includes(cpuLoad))
{
   console.log("it is match",result);
}else{
    console.log("it is not match",result);
}
expect(cpuLoad).toContain(cpuLoad);


})