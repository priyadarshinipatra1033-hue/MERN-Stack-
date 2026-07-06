// function countVowels(str){
//     let count = 0;
//     for(const char of str){
//         if( char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u'){
//             count++;

//         }
//     }
//     console.log(count)
// }
// countVowels("helloworld")
// countVowels("applemango")

// Type A function

// Function myfunction(){
//     console.log("today is a good day")
//     console.log("we learn js functions")
// }

// myfunction()

// // Type B function

// function myfunction2(a, b) {
//     console.log(a + b);
// // }

// for each loop:-

// let arr = [1,2,3,4,5,6,7,8,9,]
// arr.forEach(function printval(val){
//     console.log(val);
// });

// arr.forEach((val) => {
//     console.log(val);
// })

// example of a map function

// let nums = [1,2,3,4,5,6,7,8,9]
// let newArr = nums.map((val) => {
//     return val *val;
// });
// console.log(nums);
// console.log(newArr);

// exaple of a filter function
// print only even numbers from the array

// let nums = [1,2,3,4,5,6,7,8,9]
// let evenNums = nums.filter((val) => {
//     return val % 2 === 0;
// });
// console.log(evenNums);

// Q. we are given array of marks of student. Filter out of the marks of student that scored more than 90.

let marks = [89, 86, 34, 91, 32, 64, 92, 45];
let highMarks = marks.filter((mark) => mark > 90);
console.log(highMarks);