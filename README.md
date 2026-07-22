# Part 2: Essay Questions

##1
forEach cannot use control flow statements like break or continue inside it,  does not support async/await sequentially, use for simple iteration over array elements .

for of support control flow statements like break, continue, and return, Works with async/await for asynchronous loops,
use you need to break out of the loop and handle async operations.


##2
Hoisting is default behavior of moving variable and function declarations to the top of their current scope during the compilation phase before execution.

Temporal Dead Zone is The period between entering a scope and the actual execution.

example:
// Hoisting with var
console.log(a); // Output: undefined
var a = 5;


##3
== Compares two values for equality after performing implicit type conversion.
=== Compares both the value and the data type without performing any type conversion. 


##4
How try-catch works:
Code that might throw an error is placed inside the try block.
If an error occurs, execution in the try block stops immediately, and control passes to the catch block, which receives the error object.

##5
Type Conversion Occurs when a developer manually converts a data type from one to another using built-in functions or constructors.
let str = "123";
let num = Number(str);

Type Coercion Occurs automatically by JavaScript behind the scenes when operators are applied to incompatible data types.
let result1 = "5" + 2; // Output: "52"
let result2 = "5" - 2; // Output: 3