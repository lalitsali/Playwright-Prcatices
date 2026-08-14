import{test,expect,Locator,Page} from "@playwright/test"
test("demo on datePicker", async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")
 const dateInput:Locator=page.locator("(//input[@id='txtDate'])[1]");
 await expect(dateInput).toBeVisible();

 //using fill() method
//  dateInput.fill("12/07/2006")//dd/mm/yyyy
await dateInput.click();

// select target date
const year='2029'
const month='2' // ,march -->2
const day='7'
await page.locator("select.ui-datepicker-month").selectOption(month);
 page.locator("select.ui-datepicker-year").selectOption(year);
await page.locator(`//a[text()='${day}']`).click();
await expect(dateInput).toHaveValue("07/03/2029 ");

console.log(await dateInput.inputValue());


})