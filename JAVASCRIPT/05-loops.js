//for loop


for(let i=1; i<=5; i++){
    console.log("javascript")
}

for(let i=1; i<=10; i++){
    console.log("web development")
}

//while loop
// print web bocket 5 times useing while loop

let i = 1;
while(i<= 5){
    console.log("web - bocket");
    i++;
}


//do-while loop
//print web bocket development 5 times using do-while loop


let ii = 1;
do{
    console.log("web - bocket development");
    ii++;
}
while(ii<= 5);

//for- of loop 
    //(in string)

let str = "web develop"
for (let s of str){
    console.log(s)
}

    //(in array)
let arr = [67,78,54,56,75,33,75]
let size = 0
for(let a of arr){
    console.log(a);
    size++;
}
console.log("size of the given arr is : ",size)


//for- in loop

let student = {
    name : "rashi agrawal",
    age : 21,
    CGPA : 9 ,
    isPass : true,
    carrier : "good"
}
for (let key in student){
    console.log("key = ",key, ", \t value = ",student[key])
}