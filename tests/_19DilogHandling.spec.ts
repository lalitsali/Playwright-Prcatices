import { Page,Locator,expect,test } from "@playwright/test";

test("demo on simple Dilog Handling", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    // resgister a dialog handler

    page.on('dialog',(dialog)=>{
     console.log("dialog type is: ",dialog.type());  // return type of the dialog
     expect(dialog.type()).toContain('alert')
     console.log("dialog text: ",dialog.message()); // return message dialog from dialog
     expect(dialog.message()).toContain('I am an alert box!')
     dialog.accept();
     
    })
        await page.locator("#alertBtn").click();

    
    await page.waitForTimeout(5000)

})


test("confirmation Dilog Handling", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    // resgister a dialog handler

    page.on('dialog',(dialog)=>{
     console.log("dialog type is: ",dialog.type());  // return type of the dialog
     expect(dialog.type()).toContain('confirm')
     console.log("dialog text: ",dialog.message()); // return message dialog from dialog
     expect(dialog.message()).toContain('Press a button!')
    //  dialog.accept(); // closed dialog by accepting(ok)
    dialog.dismiss(); // closed dialog by dismiss(cancel)
     
    })
        await page.locator("#confirmBtn").click(); // opens confirmation dialog
        const input=await page.locator("//p[@id='demo']").innerText(); 
        console.log(input);
        
    
    await page.waitForTimeout(5000)
})


test.only("prompt alert Dilog Handling", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    // resgister a dialog handler

    page.on('dialog',(dialog)=>{
     console.log("dialog type is: ",dialog.type());  // return type of the dialog
     expect(dialog.type()).toContain('prompt')
     console.log("dialog text: ",dialog.message()); // return message dialog from dialog
     expect(dialog.message()).toContain('Please enter your name:')
     expect(dialog.defaultValue()).toContain("Harry Potter")
 
     dialog.accept('nill'); // closed dialog by accepting(ok)
    // dialog.dismiss(); // closed dialog by dismiss(cancel)
     
    })
        await page.locator("//button[@id='promptBtn']").click(); // opens confirmation dialog
        const input=await page.locator("//p[@id='demo']").innerText(); 
       await expect(input).toBe("Hello nill! How are you today?")
        console.log(input);
        
    
    await page.waitForTimeout(5000)

})