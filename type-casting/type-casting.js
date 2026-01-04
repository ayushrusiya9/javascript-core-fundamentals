// in js type casting define as a change data type of any veriable to diffrent data type. there are two types of type casting:
// 1. implicit type casting (coercion) 2. explicit type casting.

// 1. implicit type casting: implicit type conversion automatic by javaScript.
// 2. explicit type casting: explicit type conversion by develper in this programmer manual change the data type of any varible.

// 1. implicit examples:
// implicit type conversion depends on the opertor not values.

// + when use + operator always string concider 
// if any operator is string everything is string.
console.log(1 + '2')
console.log(1 + 'A')
console.log("2" + 1)
console.log(2 + 1 + "3") // javasCRIPT evaluate expression left to right.
console.log("2" + 1 + 3) 

// -,*,/,% 
// these don't work on a strings. 
//js convert both side to numbers.
console.log('2' - 1) // 1
console.log(1 - "2") // -1
console.log('A' * 2) // NaN
console.log('2' * 2) // 4
console.log('2' * "2") // 4
console.log("10" / 2 ) // 5
console.log(typeof("10" / 2)) // number
console.log("10" / "2") // 5
console.log("10" / "q") // NaN
console.log("10" % 2) // 0
console.log("10" % '2') // 0
console.log("A10" % '2') //NaN

// Boolean - true = 1, false = 0
console.log(true + 1) // 2
console.log(true + "1") // true1
console.log(false + 2)  // 2

// null and undefined, null = 0, undefined = NaN
console.log(typeof(undefined)) // undefined
console.log(null + undefined) // nan
console.log(null * undefined) //nan
console.log(typeof(null)) // object

// Array -> [].toString()
console.log(typeof([])) // object
console.log([] + []) // ""
console.log([] + 1) // 1
console.log([1,2] + 2) // 1,22

//objects [],{}
console.log({} + []) // [object object]
console.log({} * []) // NaN
console.log([] + {}) // NaN


// comparision coersion 
console.log(0 == "0") // true
console.log(0 == false) // true
console.log(true == false) // false
console.log("" == false) // true
console.log({} == false) // false
console.log(null == undefined) // false
//null and undefined both means no value but not 0.

