// Exercises
// 1. Create two variables, assign them numeric values, and print their multiplication result.
// 2. Create a variable to store your age and print a message using template literals that includes your age.
// 3. Create three boolean variables and use logical operators to print the result of, at least, two different conditions.
// 4. Create a little script that initialize a numeric variable, then increment it by 1, and finally, compare it with the value of pi (3.14).


let firstValue = 50
let secondValue = 20
console.log("Result of the multiplication of a * b =", firstValue * secondValue)

let yearsOld = 30
let yearsOldNow = 31
console.log(`How old were you before your birthday? ${yearsOld} years, How old are you now? ${yearsOldNow} years`)

let iHaveTime = true
let iHaveMoney = true
let itsNotRaining = false 
console.log("I have money and time, I'm going to the movies, but it started to rain. Could I get wet?", (iHaveMoney && iHaveTime) || itsNotRaining)


let freeDay = true
let isWeekEnd = true
let carRepaired = false
console.log("I need to repair the car. Should I take advantage of the day off or wait until the weekend?",(freeDay && carRepaired) || (isWeekEnd && !carRepaired) )

let gravityValue = 9.81
let piValue = 3.14
let afterGravityValue = gravityValue - 1
console.log(`If we subtract -1 to the value of the force of gravity ${gravityValue}, could we equate it to the value of PI? ${piValue}.`, afterGravityValue === piValue)