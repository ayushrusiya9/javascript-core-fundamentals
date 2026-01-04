//what is variable?
// Ans: veriable is a container where are stored.

// var -> function scope. reassign,redecleare possible. hoisting support.
// let -> block scope. reassignable but not redecleare. hoisting not support but in Temporal dead zone.
// const -> clock scope. redeclare, reassign not possible. hoisting not support but TDZ.

console.log(x) //hoisting example
var x = 10
var x = 20 // redecleare possible
x = 30 // reassignment possible
console.log(x)

// console.log(y) hoisting not support
let y = 1
// let y = 2 // give error redeclare not support
y = 2 //reassignemnt support
console.log(y)

// console.log(z) // hoisting not support
const z = 11
// const z = 12 //  redeclare not support
// z = 13 // reassignment not support because this use for constant values
console.log(z)

// Difference between var, let, const?
//Ans: var is functional scope and hoisted with undefined. let is block scope and hoisted in tdz.

// Why is const preferred?
// Ans: because it is not reassignable and prevent bugs.

// Can we change const object?
// Ans: yes, because const objects are muted.

// What is TDZ?
// Ans: tdz is a phase where let and const exist but cannot be accessed.

// Does JS have block scope?
// Ans: yes using let and const.