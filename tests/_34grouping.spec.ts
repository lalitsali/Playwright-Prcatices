import {test,expect} from "@playwright/test"


test.describe('group1',async()=>{
        test("Test 1",async()=>{
        console.log("test 1............. ");
        })

        test("Test 2",async()=>{
        console.log("test 2............. ");
        })

})


test.describe('group2',async()=>{
        test("Test 3",async()=>{
        console.log("test 3............. ");
        })

        test("Test 4",async()=>{
        console.log("test 4............. ");
        })
})

