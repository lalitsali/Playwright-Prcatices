import { test,Locator ,expect,Page,chromium} from "@playwright/test";

test("handle on tabs",async({})=>{ 
 const browser=await chromium.launch(); // create browser
    const context=await browser.newContext();  // create context

    // craete 2 pages
    const parentPage=await context.newPage();  
    await parentPage.goto("https://testautomationpractice.blogspot.com/") 
    
    //2 staement should go parallely
    // context.waitForEvent('page')
    // parentPage.locator("button[onclick='myFunction()']").click() // opens new tab/new pages
    
    const[childPage]=await Promise.all([context.waitForEvent('page'),parentPage.locator("button[onclick='myFunction()']").click()])


    //approach 1: switch between page and get titles--> when we have more than 2 page
    
    const pages=context.pages()  // raeturn an array
    console.log("number of pages craeted ",pages.length);

    console.log("title of parent page",await pages[0].title());
    console.log("title of child page", await pages[1].title());
    
        //approach 1: aleternate--> when we have only 2 page

         console.log("title of parent page:",await parentPage.title());
    console.log("title of child page:", await childPage.title());





})
