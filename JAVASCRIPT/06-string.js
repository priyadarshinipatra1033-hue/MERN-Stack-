let str= "java script"
console.log(str)
console.log(str.length)
console.log(str[0])
// console.log(str[3])
// console.log(str[4])

// literals and interpolation
let obj = {
    item: "pen",
    price : 10
};
let object = the cost of the ${obj.item} is ${obj.price} rupees  .
console.log(object);

// escape symbols

let st = "java\tscript \njava'normal'script\n java\nscript"
console.log(st)

//string methods

let strg = "  Java Script  "
console.log(strg)
console.log(strg.length)
console.log(strg.toUpperCase())
console.log(strg.toLowerCase())
console.log(strg.trim())  //removes additional space at the front and end.
console.log(strg.replace("Java","JVa"))
console.log(strg.replaceAll(" ",""))
console.log(strg.concat(str))
console.log(strg.slice(2,11))
console.log(strg.slice(5,))   //by default end length
console.log(strg.charAt(7))
// console.log(strg.charAt(1))
// console.log(strg.charAt(9))/