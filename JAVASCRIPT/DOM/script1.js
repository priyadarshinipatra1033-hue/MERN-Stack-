// let division = document.querySelector("div")
// console.log(division)

// let demo = division.getAttribute("id")
// console.log(demo)

// let para = document.querySelector("p")
// console.log(para.setAttribute("class", "newClass"))
// you can set the attribute name and value both things.

// let div = document.querySelector("div")
// div.style.backgroundColor = "blue"
// div.style.color = "yellow"
// div.style.fontSize = "20px"
// div.style.fontFamily = "monospacel"
// div.innerHTML = "This is a div element"
// div.style.visibility = "hidden" // this will hide the div element

let newButton = document.createElement("button")
newButton.innerText = "Click Me"
console.log(newButton)

let div = document.querySelector("div")
// div.append(newButton) // // this will add the button inside the div element
// div.prepend(newButton)
// div.after(newButton)
// div.before(newButton) // this will add the button before the div element

// div.remove(newbutton) // this will remove the button from the div element
let para = document.querySelector("p")
para.remove() // this will remove the paragraph element from the DOM

