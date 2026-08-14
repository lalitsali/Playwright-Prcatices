import { Page,test,Locator, Frame, expect, } from "@playwright/test";

test("demo on frames",async({page})=>{
 await page.goto("https://ui.vision/demo/webtest/frames/");
 // total no of frames prsent in website
 const frames=page.frames();
 console.log("number of frames",frames.length);

 // approch 1-->page.frame()

  
  /*
  
    const frame = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"})
    if(frame){
    await frame.locator("[name='mytext1']").fill("Hello")
    //    await frame.fill("[name='mytext1']","Hello")
    }else{
        console.log("frame is not available");       
    }
    
*/



 
 // approch 2-->using frameLocator()------

   await page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']").fill("hello")

})

test.only("inner/child frames demo",async({page})=>{
 await page.goto("https://ui.vision/demo/webtest/frames/");
 
    const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'})
    if(frame3){
        frame3.locator("[name='mytext3']").fill("welcome")
        const childframes=frame3.childFrames();
        console.log("child frames inside of frame 3: ",childframes.length);// only one chain frame exist
        const radio=childframes[0].getByLabel("I am a human")
        await radio.check();// select radio button
        await expect(radio).toBeChecked();
        
    }else{
        console.log("frame 3 is not found");
    }

    await page.waitForTimeout(5000)


})