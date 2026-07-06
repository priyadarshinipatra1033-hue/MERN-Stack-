let demo = document.querySelector("#myButton");
demo.onclick = (e) => {
    // console.log("click me 1 time");
    console.log(e);
    console.log(e.type);
    console.log(e.target);
}

let demo2 = document.querySelector("#myButton1");
demo2.onclick = () => {
    // console.log("click me 2 times");
}

let test = document.querySelector("#para");
test.onmouseover = () => {
    // console.log("I am inside the box");
}