
/*  1-absolute css locator
    2-relative css locator   


    tag with id      tag#id
    tag with class   tag.class
    tag with any other attribute tag[attribute=value]
    tag with class and  attribute  tag.class[attribute=value]

    page.locator(css/xpath)


*/

import {test,expect,Locator} from "@playwright/test";

test("demo on css locator", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

   //tag id
//    const idtag:Locator= page.locator("input#small-searchterms");
//    await idtag.fill("nill");
//    await idtag.isVisible();

    // tag class
//    const idclass:Locator= page.locator("input#small-searchterms");
//    await idclass.fill("nill");


    // tag with any other attribute tag[attribute=value]
//    await page.locator('input[class="search-box-text ui-autocomplete-input"]').fill("t-shirt");

    // tag with class and  attribute  tag.class[attribute=value]

//    await page.locator("input.search-box-text[value='Search store']").fill("sing is bling");



   
//    await page.waitForTimeout(5000);





})