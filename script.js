// // // javascript

// // // script writing 

// // // Variables 

// // // var 

// // // let 

// // // const



// // // RULES : - 


// // // var  


// // // 1. Declration     2. intialization

// // var a  =  20

// // // 3. reuse    // 4. reIntialization

// // a  = 40

// // // 5. reDeclration 

// // var a = 60


// // console.log(a);



// // // let 


// // // declration   // intialization 

// // let b = 50

// // // reuse        // reIntia

// //     b = 70


// // // redeclration

// // // let b = 80





// // console.log(b);


// // // const 

// // const c = 50 
 
// //     //   c = 60

// // // const c = 60
       


// // console.log(c);




// // examples :- 

// // ==============================
// // JavaScript Practice Questions
// // Topic: var, let, const
// // ==============================


// // Question 1
// // What is the output?

// var a = 10;
// a = 20;
// var a = 30;

// console.log(a);  // 30



// // Question 2
// // What is the output?

// let b = 50;
// b = 80;

// console.log(b);  // 80



// // Question 3
// // Will this code execute successfully or show an error?

// let c = 40;
// // let c = 60;

// console.log(c); // syntex error



// // Question 4
// // What happens when this code runs?

// const d = 100;
// // d = 200;

// console.log(d);  // typeError



// // Question 5
// // What is the output?

// var e = 15;
// var e = 25;
// e = 35;

// console.log(e); // 35



// // Question 6
// // Find and correct the error.

// const f = 10;
// // const f = 20;

// console.log(f);  // Syntexerror



// // Question 7
// // Predict the output.

// let g = 5;

// g = g + 10;

// console.log(g); // 15



// // Question 8
// // Which line causes an error?

// var h = 100;

// let i = 200;

// const j = 300;

// h = 150;
// i = 250;
// // j = 350;

// console.log(h, i, j);  // 168 



// // Question 9
// // What is the output?

// var x = 5;

// let y = 10;

// const z = 15;

// x = x + y;

// console.log(x); // 15



// // Question 10
// // Identify whether each statement is Valid or Invalid.

// var m = 10;
// var m = 20;

// let n = 30;
// n = 40;

// const p = 50;

// // p = 60;

// // let n = 70;

// console.log(m);  // 20
// console.log(n);  // 40
// console.log(p);  // 50





// printing Statement 

// 1. console.log()


let a = 10 

console.log(a);

console.log(100);


// 2. alert()

// let b = 20

// alert(b)


// 3. confirm()

// let c = "did you know js?"

// confirm(c)


// 4. prompt()

// let d = "what is your name"

// prompt(d)


// 5. document.writeln()


// document.writeln(345)




// i want to print "hello" in console side.


console.log("hello");



// i want tell user side Good morning through pop up.

// alert("good morning")


// i want to print console side user complete degree.

// let userInfo = confirm("did you complete degree !")

// console.log(userInfo);



// i want to print user age in console side 

// let userAge = prompt("what is your old!")

// console.log("user age :",userAge);


// i want to print username in ui side.

// let userName = prompt("what is your name :- ")

// document.writeln(userName)



// console mehtod()


console.log(100);


console.warn(100);


console.error(100);


console.clear()







// DataType 


// 1. primitive DataType 


//    1. string   - "123"

let one = "batch"

console.log((one));


//    2. number  - 123

let two = 123

console.log(typeof(two));


//    3. boolean  - true-1 , false-0

let three = true

console.log(typeof(three));


//    4. undefined


let four ;

console.log(four);


//    5. null


// let five = prompt()

// console.log(five);






// 2. non Primitive DataType

//  1. Array - []


// example


let fruit = ["apple","orange","banana","cherry","pineApple","tomoto","brinjal","RC car"]

console.log(fruit);
console.log(fruit[0]);
console.log(fruit[2]);


console.log(fruit[fruit.length-2]);


// 2. object - {}


let All = {
    frutiVal :  ["apple","banana","cherry","pineApple","orange"],
    vegVal   :  ["tomoto","brinjal"],
    thing    :  "RC car"
}


console.log(All.frutiVal[0]);
console.log(All.frutiVal[3]);
console.log(All.thing);



// operator 

// 1. Arithmetic operator 


// meaning                   operator 


// addition                      + 

console.log(10 + 20);

// subraction                    -

console.log(20 - 10);

// multiplication                *

console.log(10 * 20);

// division                      /

console.log(10 / 10);


// modulus                      %

console.log(10 % 10);


// Exponencial                 **


console.log(5 ** 3);       // 5 ^ 3 = 5 * 5 * 5 = 125


//  increament                ++ = +1 

// post inc                   var ++ 
// pre  inc                   ++  var

// decreament                 -- = -1 

// post dec                    var --
// pre  dec                    --  var


// example 


let z1 = 5

++z1

console.log(z1);

console.clear();

// your seaching element first find in variable side means. you can calculate that value side yet variable.

let z2 = 2     // null

    z2 = --z2  // +1+2 = 3

    console.log("z2 :", z2);


// your seaching element first find in value side means. you can calculate that entair value.

let z3 = 4   // null

let z4 = ++z3 // ++4

console.log("z3 :",z3); // 5
console.log("z4 :",z4); // 5

    


// Assignment operator 

let val = 20
let additionVal = 100

    // val = val + additionVal

    val %= additionVal

    console.log(val);
    




// comparision operator 


// meaning         operator           example          result 


// lessThen           <                  5 < 4           false

// greaterThen        >                  5 > 4           true 

// lessThenEq         <=                 5 <= 5           true

// greaterThen        >=                 10>=9            true

// loosyTypeEq        ==                 10 == "10"       true

// loosyNotEq         !=                 10 != "10"       false

// strictlyTypeEq     ===                10 === "10"      false

// strictlyNotEq      !==                10 !== 10        false





// example :- 


console.log(10 === 10);   // true
console.log(10 !== "10"); // true
console.log(10 == "10");  // true
console.log(10 != "10");  // false


// Logical Operator 


// AND    - &&

// true && true && true = true 

// false && true && true = false


// OR     - ||


// false || false || false = false 

// true  || false || false = true


// NOT    - !


// !(true) = false , !(false) = true 

console.log("logical operator");


// Question 1
console.log(25 > 15 && 10 < 20);  // true

// Question 2
console.log(50 <= 40 || 30 === 30); // true

// Question 3
console.log(!(100 > 50));  // false

// Question 4
console.log(20 == "20" && 15 !== "15"); // true

// Question 5
console.log(45 >= 45 || 10 > 100); // true

// Question 6
console.log(75 != "75" || 25 < 30); // true

// Question 7
console.log(60 === "60" && 90 >= 90); // false

// Question 8
console.log(!(35 <= 35) || 80 > 60);  // true

// Question 9
console.log((40 > 20 && 15 < 10) || 50 === 50); // true

// Question 10
console.log((70 !== "70") && !(25 > 30)); // true




console.clear();


// Concatination  +


let y1 = "spider"
let y2 = "man"

console.log(y1 + y2);


// Template string


console.log(`${y1} ghhjgjhg ${y2}`);

















// function

// date






