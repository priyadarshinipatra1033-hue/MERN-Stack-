const accountID = 1234

//const - variable
//accountID - variable name
// 1234 - variable value

let accountEmail = "web.bocket@gmail.com"


var accountPassword = "12345"
accountCity = "BHUBANESWAR"
let accountState = "ODISHA";

console.log(accountID)
console.log(accountEmail)
console.log(accountPassword)
console.log(accountCity)
console.log(accountState)

//datatypes

// number
let age = 35
console.log(age)
console.log(typeof(age))

//String
let b= "web"
console.log(b)
console.log(typeof(b))

// null
var d= null
console.log(d)
console.log(typeof(d))

//undefined
let mySalary;
console.log(mySalary)
console.log(typeof(mySalary))

//bigInt
var a = BigInt("678")
console.log(a)
console.log(typeof(a))

//boolean

let isSalaryCredited = false
console.log(isSalaryCredited)
console.log(typeof(isSalaryCredited))

//symbol
let y= Symbol("hello")
console.log(y)
console.log(y.description)
console.log(typeof(y))

const sym1 = Symbol("id")
const sym2 = sym1
console.log(sym1 == sym2)