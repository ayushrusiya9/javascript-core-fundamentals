// JavaScript Data Types
// Data types define the type of values a variable can hold.

// JavaScript has two categories of data types:
// 1. Primitive (immutable, stored by value)
// 2. Non-Primitive (mutable, stored by reference)

// 1. Primitive Data Types (Immutable)
// number, bigint, string, boolean, undefined, null, symbol

// 2. Non-Primitive Data Types (Mutable)
// object, array, function

// premitive
let a = 10, b = 10.11,c = 1290933432111 // number example
console.log(a,b,c)
let x = 'javaScript',y = "javaScript", z = `javaScript is interpreded language.` //string example template letrals used to multiline string
console.log(x,y,z)
let t = true, f = false // boolean example
console.log(t,f)
let p; // undefined example
console.log(p)
let s = Symbol('javascript') // symbol
let s0 = Symbol('javascript')
console.log(s,s0)
console.log(s === s0) // they give false bcause its use diffrent memroy to store

// non premitive