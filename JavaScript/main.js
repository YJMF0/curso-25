console.log("Hello World");
//Soy Un Comentario !!

/**
 * Soy un comentario
 * Entre Lineas
 * Que genial!!
 */

//Variables and Data Types
let firstName= "Yosluis"

//String
console.log("Nice to meet youy:", firstName)

//Integer
let x = 5
let y = 3
console.log("The sum of x + y is:", x + y)

//Float
x = 31
console.log("Now, the sum of x + y if:", x + y)

//Extra point - Low typing demostration
console.log("Now first name is:", firstName)
console.log("Sum x + firstName if:", y + firstName)

//Bolean
let isJavaScriptFun = true
console.log("Is Javascript fun?", isJavaScriptFun)

//Undefined
let z
console.log("The value of z is:", z)

console.log("Hi! My name is:" + firstName + ". I am", + x + " years old.")

console.log(`Hi! My name if ${firstName}. I am ${x} years old.`)

//Basic operations
//Aritmetic Operators: + - * / % ++ --
let a = 10
let b = 3

console.log("a + b =", a + b)
console.log("a - b =", a - b)
console.log("a * b =", a * b)
console.log("a / b =", a / b)

a = 2
b = 2

console.log("a % b", a % b)

a = 10
b = 5

a++
console.log("Now a is:", a)

b--
console.log("Now b is:", b)

//Bonus Recplicate increment with addition

a = a + 1
console.log("Now, a is:", a)

//Comparison operators: == != <> <= >=

// Basic comparison
a = 10
b = 5
c = 10
console.log("Is a equal to b?", a == b)
console.log("Is a different to b?", a != b)
console.log("Is a less to b?", a < b)
console.log("Is a greater to b?", a > b)
console.log("Is a greater than or equal to c?", a >= c)
console.log("Is c less than or equal to b?", c <= b)

/**
 * Logica operator 
 * && (AND) true true 
 * || (OR) true false o false true 
 * ! (NOT) true for false, false for true
*/

let isSunny = true
let iHaveEnergy = false

console.log("Is it a good day for a walk", isSunny && iHaveEnergy)

let iFeelTired = true
let iFeelThirsty = false
console.log("Should I druink a cup of coffe?", iFeelTired || iFeelThirsty)

let doILikeCoding = false
console.log("Do I Like coding", !doILikeCoding)

//Javascript specific operators
/**
 * Operator:
 * === 
 * !==
 */

let num1 = 5
let num2 = "5"
console.log("Is num1 strictly equal to num2?", num1 === num2)
console.log("Is num1 strictly different to num2?", num1 !== num2)




