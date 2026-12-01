

let { x, add } = require('./mod1') //directly execute the mod1 file first and then execute the rest of the code
// require() return the variables & functions

let a = 2
let b = 3

add(10,10)

console.log(a+b+x)