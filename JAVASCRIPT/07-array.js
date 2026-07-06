let arr = [23,34,45,56,67,8,53,34]

console.log(arr)
console.log(arr.length)
console.log(arr[0])
console.log(arr[4])
console.log(arr[7])

// looping over an array

let heroes = ["iron man","bat man","spyder man","super man"]
for(let i = 0;i<heroes.length;i++){
    console.log(heroes[i])
}

//for - of loop 

for(let ii of heroes){
    console.log(ii)
}

// array methods

heroes.push("thor")
console.log(heroes)
// heroes.pop()
// console.log(heroes)
heroes.unshift("hulk")
console.log(heroes)
// heroes.shift()
// console.log(heroes)

//toString

arr.toString()
console.log(arr[4])

hero_num = heroes.concat(arr)
console.log(heroes)  //does not change the actual value
console.log(hero_num)

console.log(heroes.concat(arr))  // way to view concatenated array

//slice and splice

console.log(heroes.slice(1,2))
console.log(heroes.slice(2,4))
console.log(heroes.slice(3,5))
console.log(heroes.slice(2))
console.log(heroes.slice(-3))
console.log(heroes.slice(-5,-2))

months = ["jan","mar","jun","jul"]
console.log(months)
months.splice(1,0,"feb")
console.log(months)
months.splice(3,2,"apr") 
console.log(months)