import{test,expect,Locator,Page} from "@playwright/test"

 async function selectDate(tragetMonth:String,tragetDay:String,tragetYear:String,page:Page,isFuture:boolean){
        while (true) 
        {
            const Currentmonth=await page.locator(".ui-datepicker-month").textContent()
            const Currentyear=await page.locator(".ui-datepicker-year").textContent()
            if(Currentmonth==tragetMonth && Currentyear==tragetYear){
                break;
            }
            
            if(isFuture){
             await page.locator("//span[@class='ui-icon ui-icon-circle-triangle-e']").click()  // future date
            }else{
            await page.locator("//span[@class='ui-icon ui-icon-circle-triangle-w']").click()  // past date
            }
            
        }

        const allDate= await page.locator("//table[@class='ui-datepicker-calendar']//td/a").all();
        for(let dt of allDate)
        {
            const dateText=await dt.innerText();
            if(dateText===tragetDay){
            await dt.click();
            break;
            }
        }
 }




test("demo on datePicker", async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")
 const dateInput:Locator=page.locator("#datepicker");
 expect(dateInput).toBeVisible();

 //using fill() method
//  dateInput.fill("12/07/2006")//mm/dd/yyyy
await dateInput.click();

// select target date
const year='2026'
const month='July'
const day='29'
selectDate(month,day,year,page,false)
 const expectDate='07/29/2026'
await expect(dateInput).toHaveValue(expectDate)
await page.waitForTimeout(8000)

})