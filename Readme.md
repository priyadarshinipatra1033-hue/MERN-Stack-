SYLLABUS FOR MERN STACK WEB DEVELOPMENT


    1.HTML (structuring the wedsite)
    2.CSS (Styling the web pages)
        - Bootstrap (light weight frmework)
        - Tailwind (light weight framework)
    3.Javascript (Building logic / function)
        - React JS (Library of JS)
        - Next JS ( framework of react JS)


    Backend part:-

    4. Node JS
        - Express JS (Framework)

    Database part:-

    5. MongoDB
        - Mongoose (Framework)

    API intregration and security:-

    6. Restful API integration
    7. Authentication and Authorization

    Artificial Intelligence:-

    8. Basic LLM's model (Large language model)
    9. Promt Enginnering 
    10. ChatGPT/ OpenAI/ Gemini etc..
    11. At chatbot

    Deployment and Devops part:-

    12. Hosting in vercel, render like cloud platform
    13. Use docker / AWS for Development and pipeline

    Capstone project:- 

    14.Build end-to-end MERN stack project
    15. At integration with MERN

HTML :

 HTML stands for HYPER TEXT MARKUP LANGUAGE.
- It is used for structuring the websites.
- Html is a markup language because it contains the skeleton structure of a webpage.
and it is build on tags.
- All the HTML it written with tags.
The main element of HTML is <html> tag.


 Head:           
  - in head tag we have some tags like <title> & some meta elements.
  - <title> tag contains our website title in the title bar.
  - meta elements help us to create responsive with some size.
  - we also attatch some external style sheet link in that head tag.

Body :
  - body contain all the page structure of a webpage.
  we can design & develop all the things in the body part.

Heading:
  - Heading is a major element in our HTML page.
  - there are 6 types of header are there (h1-h6)
  - <h1> is the largest heading & <h6> is the smallest.
Paragraph:
  - Paragraph plays a major role to describe our data or information breifly.
  - it is denoted by a element <p>.
Break:
  - it is used to break the line and create a newline. it is denoted by <br>.
  - it is a single tag.
Horizontal tag:
  - it is used to create a horizontal line.
  - it is also a single tag.
Image tag:
  - to put an image in our website, we need <img> tag to add image.
  - it is a single tag.
  - in img tag, there are some elements to configure image in the right direction.
  - attributes describe the behaviour of an HTML element.
  - atributes in <img> tag are:
     -> src (image source)
     -> alt (alternate of the image, image name can be put)
     -> height (image height)
     -> width (image width)
Anchor tag:
  - it is used to attach external links in our web pages.
  - it is denoted by <a>.
  - anchor tag contains 2 attributes -> href  and target
    -> href (hyper reference) : reference a point or page on another web page.
    -> target : how we can open that link.
          |-> _self : it opens that link in our own website itself.
          |-> _blank : it opens the link  by creating a new tab.
HTML Formatting :
  - to format the text in a proper way.
  - there are 10 types of formatting.
     -> <b> : for BOLD.
     -> <i> : for ITALICS.
     -> <em> : to emphasize the text.
     -> <small> : for small text.
     -> <ins> : for insert text.
     -> <del> : delete text.
     -> <mark> : mark text.
     -> <strong> : stronger text.
     -> <sup> : superscript.
     -> <sub> : subscript.

     HTML Table :-
 
 - As we draw a normal table to maintain our data so html also provide a table like structure .
 - <table> is the main tag of the html.
 - Inside html table we have :-
    - <tr> -> table row
    - <td> -> table data
    - <th> -> table heading

    sl. no.      name       salary
    1            Malay       10000
    2            Satya       20000
    3            Rakesh      30000
    4            Chiku       40000

 HTML List :-
 - As our day to day life, when we store some data inside a proper format that we called our list of data.
 - HTML also provide a list to store some data inside it.
 - In HTML there are 2 types of list are there :-
      1. Unordered list:-

         - When we store that data in a un-organized form that called our unordered list.
         - It is denoted by <ul>.
         - Inside <ul> tag we have <li> tag.(<li> -> list item)

      2. Ordered list :-

         - When we store that data in a organized form that called oredered list.
         - It is denoted by <ol>.
         - Inside <ol> tag we have <li> tag.( <li> -> list item)

 Example-
  - My fav skills are ->(UL)
     - HTML
     - CSS
     - JS
  - My fav hobbies are ->(OL)
     - read newspaper
     - do coding
     - practicing
   
Block Level Element & Inline element in HTML :-

Block level Element :-

   - A block level element alwaysnstarts on a new line, and the browser automatically add some space before & after the element.
   - A block level element always takes  up the full width available.
     Ex- <div>,<p>,<main>,<form>, <section> etc...

Inline Element :-

  - An inline element does not starts on a new line.
  - An inline only takes up as much width as necessary
  - Ex- <span>,<button>,<sup>,<sub>,<br> etc...

Form  in html :-

  - An HTML form is used to collect some user input for the data storage purpose.
  - <from> tag  is the main tag of html from.
  - inside <from> tag we have lavel & input tag for take the user input.

  - there are some input tags like->
    1. <input type= "text>
    2. <input type="button">
    3. <input type="checkbox">
    4. <input type="color">
    5. <input type= "date">
    6. <input type= "email">
    7. <input type= "file">
    8. <input type= " hidden">
    9. <input type= "image">
    10. <input type= "month">
    11. <input type= "number">
    12. <input type= "password">
    13. <input type= "radio">
    14. <input type= "range">
    15. <input type= "search">
    16. <input type= "submit">
    17. <input type= "time">
    18. <input type= "url">
    19. <input type= "week">
    20. <input type= "tel">


-----------------------------------------------------------------------------------------------------------------------------------------

 # CSS :-

  - CSS Stands for cascadding style sheet.
  - basically css works for the designing & styling our web pages.
  - css is not a programming language, it's a styling language..


   syntax:-
  
  selector{
    propoties: values;
  }
  
  ex:-

  h1{
    color:red;
    }

  - in the above example h1 is the selector, color is the properties & red is the value of the properties.
  - there are 3 types of css present. likr...
   1. inline css:-
      - we used inline css inside the tag name.
      - inline css ave highest priority by compare with other types of css.
      - we can put our styling by creating a "style" attribute inside the tag.

   2. Internal CSS:-
    - we used internal css inside <head> tag, by creating a <style> tag iside it.
    - internal css used many cases for small codebase.

   3. External CSS:-    
    - we used external css by creating  a sparate css file and link that file in our HTML page.
    - we can link the external css file by <link> tag.
    - it is most popularly used because everyone wants to see the clean code so all files have to be separated.


  SELECTOR in CSS :

   - Selector is used to select an element for the sake of designing.
   - There are 5 types of selector:
    1. ID Selector :
          - It is a type of selector that is used for unique designing.
          - It is denoted by " # "

    2. Class Selector
          - It is a type of selector used for similar designing in multiple element.
          - It is denoted by " . "
    3. Group Selector
          - It is a type of selector used to design more than one element by creating a group.
         
    4. Universal Selector

          - It is a type of selector that is used for designing whole HTML element in a single designing.
          - It is denoted by " * "

    5. Element Selector 
          - It is a type of selector used to design each single elements separately.


  Properties in CSS:

    1. color : give text color.
    2. background-color : to give a background colour.
    3. text-align: to give the alignment of the text. {centre,left,right...}
    4. text-decoration: {underline,overline,line-through...}
    5. font-weight: weight of the text .{normal,bold,bolder....}
    6. font-family: {italic,san-sarif,roboto,cursive...}
    7. line-height: gaph between to consecutive lines.{1,2,3...}
    8. text-transform : {uppercase,lowercase,capitalize..}

  Box-Model in CSS:

    - Box model in CSS is used to properly place an element in the right direction.
    - it measures all the size of that particular element and plave them.
    - there are 5 types of box model :
      1. height
      2. width
      3. border (border-radius)
      4. margin (left,right,top,bottom)
      5. padding (left,right,top,bottom)

  Display Properties in CSS :
  
    - we use display properties to showcase our elements in a proper form to display.
    basically there are 4 types of display properties like:
      1. display-inline
          takes only the space requuired by the element.
      2. display-block
          takes full space available in the width.
      3. display-inline-block
          similar to display inline but difference is that padding is applied over here.
      4. display-none
          to remove the element from the document flow (none-nothing).

  Flex-Box in CSS :

    - we can use CSS flex-box to create one dimensional designin a single page.
    - properties are :
      1. display : flex;
      2. flex- direction : row/row-reverse,column,column-reverse
      3. justify-content : center/ space-between/ space-evenly/ space-around
      4. align-item : center/ top/ bottom
      5. flex-wrap : wrap/ no-wrap

  Grid-Layout in CSS :

    - CSS Grid-layout is a 2-D layout system for the web.
    - A Grid is collection of horizontal and vetical lines creating a pattern against which we can line up our design elements.
    - some important properties of grid-layout are :
      1. display : grid;
      2. grid-template-column : repeat(4,1fr)/ 100 200 300;
      3. grid-gap: 20px/30px etc...
      4. grid-auto-rows : 100px/ 200px etc...

  CSS Units :
    - basically there are multiple units in css but we will discuss some important units :
      1. px (pixel) - fixed
      2. % (percentage) - percentage fully depend upon there present elements
          eg : 
            rakesh - 100 -> 20% = 20
            bikash - 1000  -> 20% = 200
      3. vh (viewport height)  and  vw (viewport width)  -> it will increase 
      4. vmax (viewport maximum) if the screen size can be squeezed to a phone screen so our


 Position Property :
    - specify the type of positioning method used for an element in CSS
    - there are 5 types of Position Property : 

  1. static : default value. it doesnot change their position.
  2. relative : the element is positioned relative to it's normal position.
  3. absolute : the element is positioned relative to it's ancestors.
  4. fixed : the element is positioned relative to the browser window.
  5. sticky : the element is positioned based on the user's scroll position.

Animation in CSS :

  1. Transition : to change the state of an object.
  - transition enables us to define the transition between two states of an element.
  - some important transition properties are :
    1. type of state (font-size, color, bg color)
    2. transition duration 2s/3s/4s etc...
    3. transition-timing-function :
       ease-in (first slow then fast)
     / ease-out (first fast then slow)
     / ease-in-out (slow -> fast -> slow)
     / linear (same speed throughout)
     / steps(4) etc...
    4. transition delay : 2s/3s/4s/ etc...

  - transition shorthand (property names/duration/timing- function/ delay)
   transition: font-size 2s ease -in 5s;

  2. Transform : to rotate.
     1. transform:rotate (45 degree/90 deg etc...)
     rotateX : 45deg;
     rotateY : 45deg;
     rotateZ : 45deg;

     2. transform(scale) ->
       - transform: scale(2/3 etc..);
       - transform : scale(1,2);
       - transform : scaleX(0.5);
       - transform : scaleY(0.5);

     3. transform(skew) ->
       - transform: skew(45deg);
       - transform: skewX(45deg);
       - transform: skewY(45deg);
       - transform: skewZ(45deg);


# JAVASCRIPT :

  - Javascript is used for building logics of the web page.
  - javascript is a hogh level programming language, used in both client side (frontend) as well as server side (backend).
  - javascript comes from echma script so we see the latest version of javascript in terms of echma script.
  - the latest version of javascript is ES16. 
  - NodeJs is the runtime environment of javascript.
  

 Variables is Javascript : 

  -  variables are the containers to store digital data inside it.
  - there are 3 types of variables in JS :
     
    1. var :
       it is a type of variable that is used to change the variable value in later stage.
       it was mostly used in older browser. it is now not so much in use.
    2. let :
        let is a type of variable which value can be changed at later stage.
        it is a block scope / function scope so it is used in most cases. 
    3. const : 
        constant.

      --------
      var age = 25
      
      function{
        let age = 15
        person = age ....
      }

  rules for creating variable name :

  1. Variable  names are Case- sensitive. {A is not same as a.}
  2. only letters,numbers,underscore, and some special characters($ and _ ) are allowed.
  3. do not keep white spaces pin between.
  4. only letters, underscore or special characters can be the first character, variable names cannot start with numbers.
  5. reserve words (like for, while, let,console, etc...) cannot be a variable name.

  Datatypes in Javascript :
   
   - datatype is an attribute associated with a piece of data that tells the computer system how to interpret it's value.
   - in datatype, we use type of operator to know which datatype has been used.
   - there are 2 types of datatypes in JS :
    1. primitive datatype.
      - primitive datatypes are of 7 types :
          1. number :
              contains numerical values.
          2. boolean :
              boolean values : "true" & "false"
          3. undefined :
              data which has undefined value.
          4. null :
              empty or null value
          5. bigInt :
              big Integer values
          6. string :
              sequence of characters.
              denoted by double quote "" 
          7. symbol :
              has more than one value.
              symbols are unique and used to create hidden or private properties.
              it is also used in large size application


    2. non-primitive datatypes/ reference datatypes.
      - they are the datatypes that can hold multiple data elements in a single frame.
      - they are 3 types of non-primitive datatypes:
          1. Array :
            - array is a collection of similar type of data stored in a contiguous memory location.
            - array index starts from '0' .
            example :
             let arr = [10,30,40,50,60,70]

          2. Object :-

             - Object is a reference datatype where we can store more than one element in a single frame.
             - Mainly objects are working on (key:value) pair.
                
             Ex- 
               let hari = {
               "name":"hari babu",
               "phone-no":7077831829,
               "address": "bhubneswar"
               "carrier": "good"
              }

            - in the above example ; left hand side are the "keys" , right hand side  are the "values" of that keys & hari is our object name.

          3. Function :-

            - Funstion is a block code that performs specific task.
            - Function reduce our code complexity, time & space complexity.
            - Syntax-->
                  
            Function creation ->
                   
               function my_school(){
                 console.log(" my school name is OXFORD PUBLIC SCHOOL")
                 console.log("my school has far from my home")
                 console.log("my school is at Remuna ")
               }                    
               
               function calling ->
                     
                my_school()
                my_school()
     
  
  Operator in js :-
 
   - Operator are the key features to do some task or operate some task.
   - Ex- A+B
   - IN the above example A&B are operands and "+" sign is our operator.
   - In javascript , there are 5 types of operator are there :-
        
        1. Arithmatic operator  -> (+, -, * , /, % , **)
        2. assignment operator -> (=, +=, -=, =, /=, *=)
        3. Comparison operator -> (==, !==, ===, <, >, <=, >=)
        3. logical operator -> ()
        5. unary operator -> ()

          2. Object :
           - 
          3. Function

  Conditional operators : 
  - to implement some condition in the code, there are three types of conditional statements are there:
      1. if condition :
        if condition is true then statement is true.
        syntax :
            if(condition){
              statement
            }

      2. if-else condition :
        if condition is true then statement is true otherwise false.
        syntax :
          if(condition){
            statement
          }
          else{
            statement
          }

      3. if-elif-else condition :
        check multiple conditions, if it is true then result the respective statement.
        syntax :
          if(condition){
            statement
          }
          else if(condition){
            statement
          }
          else if(condition){
            statement
          }
          else{
            default condition statement.
          }

  Loops in javascript:

    - loops are used to execute a piece of code again and again.
    - there are 5 types of loop in java.
       
       1. for loop :
         syntax :

          for(initialization ; condition ; updation){
            statement
          }
      
       2. while loop :
       syntax :
        initialization;
        while(condition){
          statement;
          updation;
        }

       3. do-while loop
       syntax :
        initialization;
        do{
          statement;
          updation;
        }
        while(condition)

       4. for-in loop :
        - it iterates on the objects.

       5. for-of loop :
        - it iterates on string & array.

  Strings in JAVASCRIPT :
    - string is a sequence of character used to represent a text.
    - to create a string ->
      let str = "web bocket"
    - we can calculate the string length by -> str.length
    - to calculate the index of the string -> str[0], str[1]...
    
    String literals and interpolation :

      String literals 
      - it's a way to have an embedded expression in the string.
      - it's denoted by the symbol `` 
      String interpolation 
      - to create a string by doing substitution of placeholder.
      eg : string test $(expression) string text.

    Escape Symbols in string :

    1. \n  : new line
    2. \t  : new tab

    String methods :
    1. str.toUpperCase()
    2. str.toLowerCase()
    3. str.trim()
    4. str.slice(start, (end-1))
    5. str.concat(str2)
    6. str.replace( oldstr , newstr )
    7. str.replaceAll( oldval , newval)
    str.charAt(idx)

ARRAY IN JAVASCRIPT :

  Array is a collection  of items.
  eg : 
    let arra = ["iron man","bat man","spyder man"]
  - array index starts from "0".
  - indexing of array -> arr[0], arr[1]....

  looping / iteration over an array :
    
    - loop -> iteration
    - syntax ->
      for(let  i=0; i< arr.length();i++){
        statement
      }

    - methods in array :
     1. push()  -> to add an element in the end
     2. pop() -> to remove an element from the end of array
     3. toString()  -> convert array to string
     4. concat()  -> add two or more array/ multiple array join
     5. unshift() -> add an element to start of the array
     6. shift() -> remove element from the start of the array
     7. slice() -> return a piece of the array
     8. splice()  -> change the original array (add, remove, replace)

    
Functions in JAVASCRIPT :

  - it is a block of code that performs specific task, can be invoked or called whenever we need.
  
  IN- Built functions:
    1. console.log("hello") -> in ths code .log() is a function.
    2. "abc".toUpperCase() -> 
    3. [1,2,3,4].push(5)

  there are 2 types of functions in js:
  1. Normal Function
   -> Type A Function

      //funtion creation :
     
      function func_name(){
        //do some task
      }

   //function calling :

      func_name()
    
   -> Type B Function

     //funtion creation :

        function func_name(parameter1,parameter2){
          //do some task
        }

     //function calling :

        func_name(arg1,arg2)

  2. Arrow Function ->

    - it is a compact way f writing a function.
    - it uses a map() function to retrieve the backend data,and  filter() function to filter the data.

    // function creation 

      const function_name = (param1,param2) => {
        //task to be done
      }

    // function calling

      function_name(arg1,arg2)


  normal function ->

    function sum(a,b){
      return a+b;
    }
    sum(2,3)


  arrow function ->

    const sum = (a,b) => {
      return a+b;
    }
    sum(2,3)

Map method/ function in js:-

   - create a new array with result of some operation. The value it's callback return are used to form a new array. Normally we create a new array by calling the function in every array element.

   - map does not change the original array.
   - It does not execute the function for empty array.
   - Syntax:-

   arr.map(callbackfunction (value, index, array))

Filter method/function in js:-

   - create a new array of element that gives true for a condition/filterization.
   - ex. all even array in the given digits.

   let newArr = arr.filter((val) => {
       return val % 2 ===0;
   })

For each loop in array:-

   - arr.forEach(callbackfunction)
   - callbackfunction -> it is a function to execute for each element in the array.
   - callbackfunction is a functionthat passed as an argument of another function.

Advanced JS :-

 1. DOM
 2. Event and Event handling
 3. Sync and Async code (promise, .then, .catch, async and await)
 4. API handling

DOM (Document Object Model):-

   - DOM stands for document object model.
   - when a web page is loaded , the browser create a document objects model of that page.
   - the HTML dom model is constucted as a tree like structure.

   Windows -> document -> HTML -> Head -> meta tags and title
                               -> body -> h1, h2, img etc.....

Why we use dom in javascript:-

 - Javascript can change all the HTML elements in the page.
 - Javascript can create , delete or edit any HTML page directly through DOM.
 - Javascript can also access css styling directly.

 Window object:-

 - The window object represent an open window in a browser.
 - It is a browser object and it automatically created by browser.
 - It is also a global object with lots of properties and methods.

 DOM manipulation:-

 1. selecting with ID -> document.getElementById("myID")
 2. selecting with class -> document.getElementsByClassName("myclass")
 3. selecting with tag -> document.getElementsByTagName("p")
 4. Query selector ->
    - document.querySelector("id/class/tap")
    - document.querySelectorAll("id/class/tag")
5. Attributes ->
    - getAttribute(attr) -> to get the attribute value
    - setAttribute(attr, value) -> to set the attribute value
6. Insert element ->
    - node.append -> adds at the end of the node (inside)
    - node.prepend -> add at the start of the node (inside)
    - node.after -> adds after the node (outside)
    - node.before -> adds before the node (outside)
7. Delete element -> 
    - node.remove(ele) -> remove the node

Event in Javascript:-
    - the change in the state of an object is known as event.
    - some famous enets are...

    1. Mouse events
    2. keyboard event
    3. form event
    4. print event...

Event handling:-
    
    - Syntax:-
  
       node.event = () => {
        //handle here
       }

Event Object:-

   - it is a special object that has details about the events.
   - all event handler have access to the event objects properties and methods. 
    Syntax:-
   node.event = (e) => {
    //handle here
   }

   Practice question:-

   Q. create a toggle button that changes the screen to dark mode when clicked and light mode when clicked again.
    
