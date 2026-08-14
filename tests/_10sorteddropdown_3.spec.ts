import {test,expect,Locator} from "@playwright/test";

test ("verify sorted dropdown",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

      const rowdropdown:Locator=page.locator("//select[@id='animals']/option");
      const arr1:string[]=await rowdropdown.allInnerTexts();
      const arr2:string[]=[...arr1];
      arr2.sort();
      for (let index = 0; index < arr1.length; index++) 
       {
            if(arr1[index]!=arr2[index]){
                console.log("array is not sorted")
                break;
          }
        //  expect(arr1).toEqual(arr2);
          console.log("arr1: "+arr1[index]+"               "+"arr2: "+arr2[index]);
        }
       
       // found duplicates 
        let  count=0;
            for (let i = 0; i < arr1.length; i++) 
       {
          for (let j = i+1; j < arr1.length; j++) {
             if(arr1[i]==arr1[j] && i!=j) {
              console.log("duplicate element presne here: "+arr1[i]);
              count++
             }
            
          }
      }
      expect(count).toBe(0);


})
// verify duplictes in dropdown
test.only("verify duplicates in dropdown",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

      const rowdropdown:Locator=page.locator("//select[@id='colors']/option");
      const arr1:string[]=await rowdropdown.allInnerTexts();
      // const arr2:string[]=[...arr1];
      // arr2.sort();
      let  count=0;
            for (let i = 0; i < arr1.length; i++) 
       {
          for (let j = i+1; j < arr1.length; j++) {
             if(arr1[i]==arr1[j] && i!=j) {
              console.log("duplicate element presne here: "+arr1[i]);
              count++
             }
            
          }
      }
      // expect(count).toBe(0);
       /*       
                const seen = new Set<string>();
                const duplicates = new Set<string>();

                for (const color of arr1) {

                    if (seen.has(color)) {
                        duplicates.add(color);
                    } else {
                        seen.add(color);
                    }
                }

                for (const color of duplicates) {
                    console.log(color);
                }  
                    
        */


})