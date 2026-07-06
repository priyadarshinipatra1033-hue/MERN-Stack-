let newbutton = document.querySelector("#mode");
let currmode = "light"; // initial state of the mode

newbutton.addEventListener("click", () => {
    if (currmode === "light") {
         currmode = "dark";
        document.querySelector("body").style.backgroundColor = "black"

    } else if (currmode === "dark") {
         currmode = "lighter";
        document.querySelector("body").style.backgroundColor = "lightgray"

     } else if (currmode === "darker") {
         currmode = "lighter";
        document.querySelector("body").style.backgroundColor = "pink"

     } else if (currmode === "lighter") {
         currmode = "darker";
        document.querySelector("body").style.backgroundColor = "purple"
       
    } else {
         currmode = "light";
        document.querySelector("body").style.backgroundColor = "white"
       
    }
    console.log(currmode)   
})