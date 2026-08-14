// ==========================================================
// TypeScript Functions - Complete Notes with Examples
// ==========================================================

console.log("========= TYPESCRIPT FUNCTIONS =========\n");

// ==========================================================
// 1. Function Declaration
// ==========================================================
// A normal named function.

function greet(): void {
    console.log("1. Hello from Function Declaration");
}
greet();


// ==========================================================
// 2. Function with Parameters & Return Type
// ==========================================================
// Accepts input and returns a value.

function add(a: number, b: number): number {
    return a + b;
}
console.log("2. Addition:", add(10, 20));


// ==========================================================
// 3. Function Expression
// ==========================================================
// Function stored inside a variable.

const multiply = function (a: number, b: number): number {
    return a * b;
};

console.log("3. Multiplication:", multiply(5, 4));


// ==========================================================
// 4. Arrow Function (Most Used)
// ==========================================================
// Short syntax introduced in ES6.

const subtract = (a: number, b: number): number => {
    return a - b;
};

console.log("4. Subtraction:", subtract(20, 5));


// ==========================================================
// 5. Anonymous Function
// ==========================================================
// Function without a name.

setTimeout(function () {
    console.log("5. Anonymous Function Executed");
}, 1000);


// ==========================================================
// 6. Immediately Invoked Function Expression (IIFE)
// ==========================================================
// Executes immediately.

(function () {
    console.log("6. IIFE Executed");
})();


// ==========================================================
// 7. Callback Function
// ==========================================================
// Function passed as an argument.

function welcome(name: string, callback: () => void) {
    console.log("7. Welcome", name);
    callback();
}

welcome("Lalit", () => {
    console.log("Callback Executed");
});


// ==========================================================
// 8. Higher Order Function
// ==========================================================
// Takes another function as parameter.

function calculator(
    a: number,
    b: number,
    operation: (x: number, y: number) => number
) {
    return operation(a, b);
}

console.log(
    "8. Higher Order Function:",
    calculator(10, 20, (x, y) => x + y)
);


// ==========================================================
// 9. Recursive Function
// ==========================================================
// Function calls itself.

function factorial(n: number): number {
    if (n === 1) return 1;
    return n * factorial(n - 1);
}

console.log("9. Factorial:", factorial(5));


// ==========================================================
// 10. Optional Parameter
// ==========================================================
// Parameter may or may not be passed.

function student(name: string, city?: string) {
    console.log("10.", name, city);
}

student("Lalit");
student("Lalit", "Nashik");


// ==========================================================
// 11. Default Parameter
// ==========================================================
// Default value is used if nothing is passed.

function country(name: string = "India") {
    console.log("11.", name);
}

country();
country("USA");


// ==========================================================
// 12. Rest Parameter
// ==========================================================
// Accepts multiple values.

function total(...numbers: number[]): number {
    return numbers.reduce((sum, value) => sum + value, 0);
}

console.log("12. Total:", total(10, 20, 30, 40));


// ==========================================================
// 13. Function Overloading
// ==========================================================
// Same function with multiple signatures.

function display(value: string): void;
function display(value: number): void;

function display(value: any): void {
    console.log("13.", value);
}

display("Playwright");
display(100);


// ==========================================================
// 14. Async Function
// ==========================================================
// Used for asynchronous operations.

async function login(): Promise<void> {
    console.log("14. Login Successful");
}

login();


// ==========================================================
// 15. Async Arrow Function
// ==========================================================

const logout = async (): Promise<void> => {
    console.log("15. Logout Successful");
};

logout();


// ==========================================================
// 16. Generator Function
// ==========================================================
// Uses yield keyword.

function* numbers() {
    yield 1;
    yield 2;
    yield 3;
}

const generator = numbers();

console.log("16.", generator.next().value);
console.log("16.", generator.next().value);
console.log("16.", generator.next().value);


// ==========================================================
// 17. Generic Function
// ==========================================================
// Works with any data type.

function print<T>(value: T): T {
    return value;
}

console.log("17.", print<string>("Hello"));
console.log("17.", print<number>(123));


// ==========================================================
// 18. Constructor Function
// ==========================================================

function Person(this: any, name: string) {
    this.name = name;
}

const person = new (Person as any)("Lalit");
console.log("18.", person.name);


// ==========================================================
// 19. Class Method
// ==========================================================

class Employee {
    show(): void {
        console.log("19. Employee Method");
    }
}

const emp = new Employee();
emp.show();


// ==========================================================
// Return Types
// ==========================================================

function num(): number {
    return 100;
}

function text(): string {
    return "TypeScript";
}

function bool(): boolean {
    return true;
}

function nothing(): void {
    console.log("Void Function");
}

console.log("\nReturn Types");
console.log(num());
console.log(text());
console.log(bool());
nothing();


// ==========================================================
// Summary
// ==========================================================

console.log("\n========================================");
console.log("Function Types Covered");
console.log("========================================");

console.log("1. Function Declaration");
console.log("2. Function with Parameters");
console.log("3. Function Expression");
console.log("4. Arrow Function");
console.log("5. Anonymous Function");
console.log("6. IIFE");
console.log("7. Callback Function");
console.log("8. Higher Order Function");
console.log("9. Recursive Function");
console.log("10. Optional Parameter");
console.log("11. Default Parameter");
console.log("12. Rest Parameter");
console.log("13. Function Overloading");
console.log("14. Async Function");
console.log("15. Async Arrow Function");
console.log("16. Generator Function");
console.log("17. Generic Function");
console.log("18. Constructor Function");
console.log("19. Class Method");
console.log("========================================");