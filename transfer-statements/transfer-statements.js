// Transfer statement
// transfer statments used to jump execution.
// types of transfer statement
// 1. break, 2. continue, 3. return

// 1. break
// it is used to terminate a loop.
// also used in switch 

// example:
for(let i = 1; i <= 10; i++){
    if(i == 7) break;
    console.log(i)
}

// 2. continue
// used to skip current itration.

// example:
for(let i = 1; i <= 10; i++){
    if (i == 6) continue
    console.log(i)
}

// 3. return 
// return terminate a function

// important:
// return works only inside a function.
// If it appears to work outside, it is due to the execution environment implicitly wrapping the code in a function.

for(let i = 1; i <= 10; i++){
    console.log(i)
    if(i == 4) return;
}

console.log('hello')