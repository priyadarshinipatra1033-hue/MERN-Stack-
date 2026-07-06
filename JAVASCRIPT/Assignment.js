//write a code to give grades according to scores.

let score=67;
let Grade;
if(score>100){
    Grade = "invalid"
}
else if(score >90){
    Grade='A+'
}
else if(score >80){
    Grade='A'
}
else if(score >70){
    Grade='B'
}
else if(score >60){
    Grade='C'
}
else if(score >50){
    Grade='D'
}
else if(score >40){
    Grade='E'
}
else{
    Grade='FAIL'
}
console.log("Grade : ",Grade);

//1. for a given array with marks of students -> [78,98,54,32,98,25,70]. find the average marks of the student.

let students = [78,98,54,32,98,25,70]
let sum=0
for(let i of students){
    sum=sum+i
}
let avg = sum/students.length
console.log(avg)

console.log((78+98+54+32+98+25+70)/7)


// 2. for a given aray with price of 5 items -> [789, 543, 590, 432, 489].
   //all items have an offer of 10% off.
   //change the array to store final price after applying offer.

let price = [789, 543, 590, 432, 489]
let discount_price = []
for(let pr of price){
    let disc = (pr - pr/10)
    discount_price.push(disc)
}
console.log("the discounted price is \n",discount_price)

// [ 710.1, 488.7, 531, 388.8, 440.1 ]


let price = [789, 543, 590, 432, 489]
for(let i=0;i<price.length;i++){
    let disc = (price[i] - price[i]/10)
    price.push(disc)
    price.shift() 
}
console.log("the discounted price is \n",price)


//the discounted price is  [ 710.1, 531, 440.1, 477.9, 430.10999999999996 ]

let items = [789, 543, 590, 432, 489]
let i = 0;
for(let val of items){
    console.log(value of ${i} = ${val})
    let offer = val/10;
    items[i] = items[i] - offer;
    console.log(value after the offer = ${items[i]})
    i++;
}