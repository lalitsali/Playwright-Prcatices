
/*
| Playwright Action            | Used For                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| **goto()**                   | Open a webpage.                                                                      |
| **click()**                  | Click buttons, links, checkboxes, radio buttons, etc.                                |
| **dblclick()**               | Double-click an element.                                                             |
| **check()**                  | Select a checkbox or radio button.                                                   |
| **uncheck()**                | Deselect a checkbox.                                                                 |
| **fill()**                   | Enter text into an input field.                                                      |
| **clear()**                  | Remove existing text from an input field.                                            |
| **press()**                  | Press a keyboard key (Enter, Tab, Escape, etc.).                                     |
| **pressSequentially()**      | Type text character by character like a real user.                                   |
| **selectOption()**           | Select an option from a dropdown (`<select>`).                                       |
| **hover()**                  | Move the mouse over an element (hover menus, tooltips).                              |
| **focus()**                  | Set keyboard focus on an element.                                                    |
| **blur()**                   | Remove focus from an element.                                                        |
| **setInputFiles()**          | Upload one or more files.                                                            |
| **dragTo()**                 | Perform drag-and-drop between elements.                                              |
| **scrollIntoViewIfNeeded()** | Scroll until an element is visible.                                                  |
| **screenshot()**             | Capture a screenshot of the page or an element.                                      |
| **locator()**                | Locate elements using CSS, XPath, text, etc.                                         |
| **getByRole()**              | Locate elements by ARIA role (recommended).                                          |
| **getByLabel()**             | Locate form controls by their label.                                                 |
| **getByText()**              | Locate elements by visible text.                                                     |
| **getByPlaceholder()**       | Locate inputs by placeholder text.                                                   |
| **getByAltText()**           | Locate images by alt text.                                                           |
| **getByTitle()**             | Locate elements by the `title` attribute.                                            |
| **getByTestId()**            | Locate elements using `data-testid`.                                                 |
| **waitForSelector()**        | Wait until an element appears.                                                       |
| **waitForURL()**             | Wait until the page navigates to a specific URL.                                     |
| **waitForLoadState()**       | Wait for the page to reach a load state (`load`, `domcontentloaded`, `networkidle`). |
| **reload()**                 | Reload the current page.                                                             |
| **goBack()**                 | Navigate to the previous page.                                                       |
| **goForward()**              | Navigate to the next page.                                                           |
| **title()**                  | Get the page title.                                                                  |
| **url()**                    | Get the current page URL.                                                            |
| **textContent()**            | Get the text content of an element.                                                  |
| **innerText()**              | Get the visible text of an element.                                                  |
| **isVisible()**              | Check if an element is visible.                                                      |
| **isEnabled()**              | Check if an element is enabled.                                                      |
| **isDisabled()**             | Check if an element is disabled.                                                     |
| **isChecked()**              | Check if a checkbox or radio button is selected.                                     |
*/                                    


import { test, expect, Locator } from "@playwright/test";


//input box / checkbox
test("Test input Actions", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
      
    const textbox: Locator = page.locator("//input[@id='name']");
        await textbox.fill("Lalit");
        await expect(textbox).toBeVisible();
        console.log(await textbox.inputValue())
    const valueOfnputbox:String=await textbox.inputValue();
        await expect(valueOfnputbox).toBe("Lalit");

    const length:any= await textbox.getAttribute("maxlength");
        expect(length).toBe("15");
        console.log(await page.url());

});



//radio button
test("Test Actions-radio button", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
      
    const checkbox: Locator = page.locator("//input[@id='male']");
        // await checkbox.click();
        expect(await checkbox.isChecked()).toBe(false);
        

});

//checkbox button
test("Test Actions - checkbox ", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    
   /*    // 1. for capture single checkbox
        const sunday:Locator= page.getByLabel('Sunday');
            await sunday.check();
            expect(await sunday.isChecked()).toBe(true);

        // for capture all checkbox and assert each checked
        const day:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
        
        for (let index = 0; index < day.length; index++) {
            const Days:Locator= page.getByLabel( day[index]);
            await Days.check();
            await expect( page.getByLabel( day[index])).toBeChecked();
        }
                      await page.waitForTimeout(5000);

        // const anotherday:Locator= page.getByLabel('Tuesday');
        // await expect(anotherday).toBeChecked();

       // 2. for capture all checkbox and assert each checked
        const checkboxes:Locator[]= day.map(index => page.getByLabel(index))
        await expect(checkboxes.length).toBe(7);

        // 3. Uncheck last 3 checkboxes
            for (const dayName of day.slice(-3)) 
            {
                const checkbox = page.getByLabel(dayName);
                await checkbox.uncheck();
                await expect(checkbox).not.toBeChecked();
            }
                        await page.waitForTimeout(5000);

        // 4. toggle checkboxes: if checke ,uncjeck and unccek, checked, assert state flipped
      const daysss:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
        
        for (let index = 0; index < daysss.length; index++) {
            const Days:Locator= page.getByLabel( daysss[index]);
            if(await Days.isChecked()){
              await Days.uncheck();
              await expect(Days).not.toBeChecked();
            }else{
              await Days.check();
              await expect(Days).toBeChecked();
            }
           
        }


                    //5. randomely select check boxes-select checkboxes by index - 1, 3, 6
                const arr: number[] = [1, 3, 6];

                for (const i of arr) {
                    const checkbox = page.getByLabel(daysss[i]);
                    await checkbox.check();
                    await expect(checkbox).toBeChecked();
                }
      
            await page.waitForTimeout(5000); 
            
    */


     const day:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
     const weekname:string="Friday";
     for(const i of day){
        if(i.toLowerCase()===weekname.toLowerCase()){
            const checkbox =page.getByLabel(i);
            checkbox.check();
            await expect(checkbox).toBeChecked();
        }
     }


});


