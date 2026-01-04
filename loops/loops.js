// Loops
// loops are used to perform repeated task
// types of loops
// 1. for loop, 2. do..while loop, 3. while loop, 4. for..in loop, 5. for..of loop

// 1. for loop - for loop run untill specified condition false
// syntex:
// for (intialization; condition; increament/decreament){
//      statements.....
// }

// print number 1 to 10
for(let i = 1; i <=10; i++){
    console.log(i)
}

// 2. do...while loop
// syntex:
// do{
// statements...
// increament/decreament
// }while(conditon)

// print 1 to 10
let c = 1
do{
    console.log(c)
    c++
}while(c <= 10)


// 3. while loop
// syntex:
// while(condition){
// statements..
// incre/decre
// }

// print 1 to 10
let d = 1
while(d <= 10){
    console.log(d)
    d++
}

// 4. for..in loop - loops on objects and properties name best for object.
// syntex:
// for(variable in object){
// statements....
// }

// example
let myDetails = {
    name:'ayush',
    age: 21,
    city:'bhopal'
}
for(let i in myDetails){
    console.log(i + ":" + myDetails[i])
}

// example with Array - in this they treat index as a key not recomended for array
let my_details = ['ayush',21,"bhopal"]
for(let i in my_details){
    console.log(i + ":" + my_details[i])
}

// 5. for..of loop - loops on values of itrables array and strings.
// syntext :
//for(variabel of itrable){
// statements...
// }

// example: for array
let my_arr = ['ayush',21,"bhopal",5.7,true,null]
for(let i of my_arr){
    console.log(i)
}

// example : string
let a = "ayush rusiya"
for(let i of a){
    console.log(i)
}

// example: object - they give error data types is not itable it means they only work itrables.
// for(let i of myDetails){
//     console.log(myDetails[i])
//     console.log(i)
// }

