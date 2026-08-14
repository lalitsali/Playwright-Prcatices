
// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.


import {test,expect, Locator} from "@playwright/test"

test(" Demo on Playwright locators",async({page})=>{

     await page.goto("https://practice.expandtesting.com/");
   /*  All images should have an alt attribute that describes the image.
      You can locate an image based on the text alternative using page.getByAltText().--> img/area*/
     
      const logo:Locator = page.getByAltText("Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman.");
      await expect(logo).toBeVisible();

      /* Inputs may have a placeholder attribute to hint to the user what value should be entered. 
      You can locate such an input using page.getByPlaceholder(). */

      await page.getByPlaceholder("Search an example...").fill("web inputs")
            


    /*  Find an element by the text it contains. 
      You can match by a substring, exact string, or a regular expression when using page.getByText().*/

      // await expect(page.getByText("Automation Testing Practice WebSite")).toBeVisible();
      await expect(page.getByText(/automation\s+Testing\s+Practice\s+WebSite/i)).toBeVisible(); //yo ignore case sensitivity

      /*Most form controls usually have dedicated labels that could be conveniently used to interact with the form. 
      In this case, you can locate the control by its associated label using page.getByLabel().*/

      await page.getByRole("link",{name:"Web inputs"}).first().click();
      await page.getByLabel('Input: Number').fill("1213");
      await page.getByLabel('Input: Text').fill("auto");
      await page.getByLabel('Input: Password').fill("lalit@123");


    /*The page.getByRole() locator reflects how users and assistive technology perceive the page, 
      for example whether some element is a button or a checkbox. When locating by role, you should 
      usually pass the accessible name as well, so that the locator pinpoints the exact element.*/

      // await page.getByRole("link",{name :'Test Cases'}).first().click();
      // await expect(page.getByRole("heading",{name:'Practice Test Cases'})).toBeVisible();

      await Promise.all([
          page.waitForURL("**/test-cases"),
          page.getByRole("link", { name: "Test Cases" }).first().click(),
      ]);

      await expect(
          page.getByRole("heading", { name: "Practice Test Cases" })
      ).toBeVisible();

   
     await page.goto("http://127.0.0.1:5500/Playwright-Practice/JavaScript/practice.html");

    // getByTitle
    await expect(page.getByTitle("Playwright Official Website")).toBeVisible();

    await page.getByTitle("Submit Form").click();

    // getByTestId
    await page.getByTestId("username").fill("Lalit");

    await page.getByTestId("password").fill("lalit@123");

    await page.getByTestId("login-btn").click();
     
})
























