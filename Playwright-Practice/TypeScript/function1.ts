//1. named function--  function declaration
//2. anonymous Function--- function expression
//3. Arrow function--- =>
//4.constructor function -- class

// =========================================================
// TYPES OF FUNCTIONS IN TYPESCRIPT
// =========================================================

// 1. Named Function (Function Declaration)
// A function with a name. It can be called before or after its declaration
// because it is hoisted.
// greet(10);

// function greet(a:number): void {
//     console.log("1. Named Function",a);
// }


// =========================================================

// 2. Anonymous Futnction (Function Expression)
// A function without a name assigned to a variable.
// It cannot be called before its declaration.

// const adds = function (a: number, b: number): number {
//     return a + b;
// };

// console.log("2. Anonymous Function:", adds(10, 20));


// =========================================================

// 3. Arrow Function
// Short syntax introduced in ES6.
// Commonly used in TypeScript and Playwright.

// const multiplys = (a: number, b: number): number => {
//     return a * b;
// };

// console.log("3. Arrow Function:", multiplys(5, 6));


// =========================================================

// 4. Constructor Function
// Used to create objects with the 'new' keyword.
// Mostly replaced by classes in modern TypeScript.

// function Person(this: any, name: string, age: number) {
//     this.name = name;
//     this.age = age;
// }

// const p1 = new (Person as any)("Lalit", 23);

// console.log("4. Constructor Function:");
// console.log(p1.name);
// console.log(p1.age);


// =========================================================

// 5. Class Method
// Modern way to create objects and methods.

// class Student {
//     constructor(public name: string) {}

//     display() {
//         console.log("5. Class Method:", this.name);
//     }
// }

// const s1 = new Student("Rahul");
// s1.display();


// 2. Anonymous Function - Function Expression - A function which will not have
// any name. A function which is declared without any name that function will get
// stored inside a variable and that variable becomes the name of the function.

// callback function

/*

Syntax:

const variable = function(parameter:datatype):returnType
{
 code to be executed
 return
}

variable(arguments)


*/

let c = 10
let d = 90
let e = c+d

const sum1 = function(a:number, b:number){
  return(a+b);
}

let result1 = sum1(30,70)
// console.log(result1);

// Callback Function - A function which will be utlised as a parameter of another function
// is knowm as call back function

function add1(a:number){ // a = 10
//   console.log(a)
}

add1(10)

// let j = function(){}

function add(fun:Function){ // fun = function()
    fun()
}

add(function(){
    // console.log("This is a callback function");
})


// method overloading
function add(a: number, b:number= 20): number{
    return a+b;
}
function add(a: number, b: number, c: number): number{
return a+b+c;
};


console.log(add(10));      // 30
console.log(add(10, 20, 30));  // 60

function display(a: string, b?: number) {
    if (b === undefined) {
        console.log("Name:", a);
    } else {
        console.log("Name:", a, "Age:", b);
    }
}

// Rest Parameter (...) in TypeScript

// A rest parameter allows a function to accept any number of arguments.

// display("Samir");
// display("Samir", 25);

function display(...names: string[]) {
    console.log(names);
}

display("Samir");
display("Samir", "Lalit", "Rahul",1.12);

function add(...numbers: number[]) {
    let sum = 0;

    for (const num of numbers) {
        sum += num;
    }

    return sum;
}

console.log(add(10, 20));           // 30
console.log(add(10, 20, 30));       // 60
console.log(add(10, 20, 30, 40));   // 100