import {test,expect} from "@playwright/test"

test.beforeAll('BeforeAll',async()=>{
    console.log("this is before all......");  
})    

test.afterAll('AfterAll',async()=>{
    console.log("this is after all......");  
}) 

 test.beforeEach('Beforeeach',async()=>{
    console.log("this is before each.......");
 })

  test.afterEach('Aftereach',async()=>{
    console.log("this is after each.......");
 })


        test("Test 1",async()=>{
        console.log("test 1............. ");
        })

        test("Test 2",async()=>{
        console.log("test 2............. ");
        })

        test("Test 3",async()=>{
        console.log("test 3............. ");
        })

        test("Test 4",async()=>{
        console.log("test 4............. ");
        })