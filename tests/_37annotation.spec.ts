/*
only
skip
fail
fixme
slow

*/

import {test,expect,Page} from "@playwright/test"


/*
// it will excutes single test cases
test.only("test 1",async({page})=>{ 
await page.goto("https://www.google.com/")
await expect(page).toHaveTitle("Google")
})

*/

// this test will not/skip excutes
test.skip("test 2",async({page})=>{ 
await page.goto("https://www.google.com/")
await expect(page).toHaveTitle("Google")
})

// this test intentionally fail by tester
test.fail("test 3",async({page})=>{ 
await page.goto("https://www.google.com/")
await expect(page).toHaveTitle("Google")
})

// this test marks as fail and it would not run
test.fixme("test 4",async({page})=>{ 
await page.goto("https://www.google.com/")
// no asertion
})

// this test takes time excutes  upto 3*30 sec
test("test 5",async({page})=>{ 
    test.slow()
await page.goto("https://www.google.com/")
await expect(page).toHaveTitle("Google")
})





