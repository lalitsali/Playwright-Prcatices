/*


/*
 1.run only sanity test
 npx playwright test _38tagging.spec.ts --grep "@sanity"

 2.run only regression test
 npx playwright test _38tagging.spec.ts --grep "@regression"

 3.run only belongs to sanity and  regression test
 npx playwright test _38tagging.spec.ts --grep "(?=.*@sanity)(?=.*@regression)" 

 4.Run test belongs to eithe sanity or regression
 npx playwright test _38tagging.spec.ts --grep "sanity||@regression" 

 5. run sanity test which are not belongs to regression
 npx playwright test _38tagging.spec.ts --grep "@sanity" --grep-invert "@regression"


 */


import {test,expect} from "@playwright/test"

test("check title of homepage", {tag:"@sanity"},async({page})=>{ 
await page.goto("https://www.google.com/")
await expect(page).toHaveTitle("Google")
})



test("check navigation to store page", {tag:"@regression"},async({page})=>{ 
await page.goto("https://www.google.com/")
await page.locator("text='Store'").click()
await expect(page).toHaveTitle("Google Store for Google Made Devices & Accessories")
})

test("check top recommendations", { tag:[ '@regression','@sanity'] }, async ({ page }) => {
  await page.goto("https://www.google.com/");
  await page.locator("text=Store").click();
  await expect(page.locator("text='Our Top Recommendations.'"))
    .toHaveText("Our Top Recommendations.");
});