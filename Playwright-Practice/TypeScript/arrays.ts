
// let arr=[1,2,3,4,5]
// for(const a of arr){
//    console.log(a++);


   
// }
const arr2=[1,2,3,4,5]

arr2[0]=5
console.log(arr2[0]);
arr2.push(66)
for(let a of arr2){
   console.log(a++);
   
}//we can change value and and add value 
// but we can not reassignmentr arr2=[1,2,3,4,5,0]--error 

let si = new Array<string>("d","l");

console.log(si[3]);

console.log("************* methods of arrays*****************");
let arr3=[10,2,"TS",true,"js"]
console.log(arr3);
//1.push()--add value at the end of array
arr3.push("new value",false)
console.log(arr3);

//2. pop --delete value at the end of array
arr3.pop();
console.log(arr3);

// what is difference between push and unshift
//3. unshift --add value at the start of array
// what is difference between pop and shift
//4. shift --delete value at the start of array
// what is difference between splice and slice
let browser=["chrome","firefox","safari","edge","opera"]

//5. splice(startIndex,deleteCount,..ele)  --delete value from the middle of array
//  whereas splice() modifies the original array by adding, deleting, or replacing elements.

browser.splice(1,2,"new browser")
console.log(browser);//[ 'chrome', 'new browser', 'edge', 'opera' ]


//6. slice(startIndex?,endIndex-1?) --copy value from the middle of array
// slice() returns a portion of an array without modifying the original array,
let alpha=["A","B","C","D","E"]
console.log(alpha.slice()); //[ 'A', 'B', 'C', 'D', 'E' ]

let arr5=alpha.slice(2,4)//(4,2)--> empty array[]
console.log(arr5);//[ 'C', 'D' ]
let arr6=alpha.slice(-4,-2)//
console.log(arr6);//[ 'B', 'C' ]  right side cout[..-2,-3,-4]

console.log("************* methods of arrays IndexOf *****************");
//6. indexOf(value,startIndex ? ) --return index of value if present otherwise return -1
let arr7=[10,20,30,40,30,50]
console.log(arr7.indexOf(30)); //2 first occurence of 30
console.log(arr7.indexOf(30,3)); //4 from index 3 it will search for 30 and return index of 30
console.log(arr7.indexOf(100)); //-1 not present

console.log("************* methods of lastIndexOf *****************");
//7. lastIndexOf(value,endIndex ? ) --return index of last occurrence of value if present otherwise return -1
console.log(arr7.lastIndexOf(30)); //4 last occurence of 30
console.log(arr7.lastIndexOf(30,3)); //2 from index 3 it will search for 30 and return index of 30
console.log(arr7.lastIndexOf(100)); //-1 not present

console.log("************* methods of Includes *****************");
//8. includes(value,startIndex ? ) --return true if value is present otherwise return false
console.log(arr7.includes(30)); //true
console.log(arr7.includes(100)); //false;
console.log("************* methods of join *****************");
let arr8=[

//assignment
console.log("*************assignment*****************");

for(let i=0;i<arr7.length;i++){
  if(arr7[i]===30){
    console.log("index of 30 is "+i);
  }
}





