// // // // // // // javascript

// // // // // // // script writing 

// // // // // // // Variables 

// // // // // // // var 

// // // // // // // let 

// // // // // // // const



// // // // // // // RULES : - 


// // // // // // // var  


// // // // // // // 1. Declration     2. intialization

// // // // // // var a  =  20

// // // // // // // 3. reuse    // 4. reIntialization

// // // // // // a  = 40

// // // // // // // 5. reDeclration 

// // // // // // var a = 60


// // // // // // console.log(a);



// // // // // // // let 


// // // // // // // declration   // intialization 

// // // // // // let b = 50

// // // // // // // reuse        // reIntia

// // // // // //     b = 70


// // // // // // // redeclration

// // // // // // // let b = 80





// // // // // // console.log(b);


// // // // // // // const 

// // // // // // const c = 50 
 
// // // // // //     //   c = 60

// // // // // // // const c = 60
       


// // // // // // console.log(c);




// // // // // // examples :- 

// // // // // // ==============================
// // // // // // JavaScript Practice Questions
// // // // // // Topic: var, let, const
// // // // // // ==============================


// // // // // // Question 1
// // // // // // What is the output?

// // // // // var a = 10;
// // // // // a = 20;
// // // // // var a = 30;

// // // // // console.log(a);  // 30



// // // // // // Question 2
// // // // // // What is the output?

// // // // // let b = 50;
// // // // // b = 80;

// // // // // console.log(b);  // 80



// // // // // // Question 3
// // // // // // Will this code execute successfully or show an error?

// // // // // let c = 40;
// // // // // // let c = 60;

// // // // // console.log(c); // syntex error



// // // // // // Question 4
// // // // // // What happens when this code runs?

// // // // // const d = 100;
// // // // // // d = 200;

// // // // // console.log(d);  // typeError



// // // // // // Question 5
// // // // // // What is the output?

// // // // // var e = 15;
// // // // // var e = 25;
// // // // // e = 35;

// // // // // console.log(e); // 35



// // // // // // Question 6
// // // // // // Find and correct the error.

// // // // // const f = 10;
// // // // // // const f = 20;

// // // // // console.log(f);  // Syntexerror



// // // // // // Question 7
// // // // // // Predict the output.

// // // // // let g = 5;

// // // // // g = g + 10;

// // // // // console.log(g); // 15



// // // // // // Question 8
// // // // // // Which line causes an error?

// // // // // var h = 100;

// // // // // let i = 200;

// // // // // const j = 300;

// // // // // h = 150;
// // // // // i = 250;
// // // // // // j = 350;

// // // // // console.log(h, i, j);  // 168 



// // // // // // Question 9
// // // // // // What is the output?

// // // // // var x = 5;

// // // // // let y = 10;

// // // // // const z = 15;

// // // // // x = x + y;

// // // // // console.log(x); // 15



// // // // // // Question 10
// // // // // // Identify whether each statement is Valid or Invalid.

// // // // // var m = 10;
// // // // // var m = 20;

// // // // // let n = 30;
// // // // // n = 40;

// // // // // const p = 50;

// // // // // // p = 60;

// // // // // // let n = 70;

// // // // // console.log(m);  // 20
// // // // // console.log(n);  // 40
// // // // // console.log(p);  // 50





// // // // // printing Statement 

// // // // // 1. console.log()


// // // // let a = 10 

// // // // console.log(a);

// // // // console.log(100);


// // // // // 2. alert()

// // // // // let b = 20

// // // // // alert(b)


// // // // // 3. confirm()

// // // // // let c = "did you know js?"

// // // // // confirm(c)


// // // // // 4. prompt()

// // // // // let d = "what is your name"

// // // // // prompt(d)


// // // // // 5. document.writeln()


// // // // // document.writeln(345)




// // // // // i want to print "hello" in console side.


// // // // console.log("hello");



// // // // // i want tell user side Good morning through pop up.

// // // // // alert("good morning")


// // // // // i want to print console side user complete degree.

// // // // // let userInfo = confirm("did you complete degree !")

// // // // // console.log(userInfo);



// // // // // i want to print user age in console side 

// // // // // let userAge = prompt("what is your old!")

// // // // // console.log("user age :",userAge);


// // // // // i want to print username in ui side.

// // // // // let userName = prompt("what is your name :- ")

// // // // // document.writeln(userName)



// // // // // console mehtod()


// // // // console.log(100);


// // // // console.warn(100);


// // // // console.error(100);


// // // // console.clear()







// // // // // DataType 


// // // // // 1. primitive DataType 


// // // // //    1. string   - "123"

// // // // let one = "batch"

// // // // console.log((one));


// // // // //    2. number  - 123

// // // // let two = 123

// // // // console.log(typeof(two));


// // // // //    3. boolean  - true-1 , false-0

// // // // let three = true

// // // // console.log(typeof(three));


// // // // //    4. undefined


// // // // let four ;

// // // // console.log(four);


// // // // //    5. null


// // // // // let five = prompt()

// // // // // console.log(five);






// // // // // 2. non Primitive DataType

// // // // //  1. Array - []


// // // // // example


// // // // let fruit = ["apple","orange","banana","cherry","pineApple","tomoto","brinjal","RC car"]

// // // // console.log(fruit);
// // // // console.log(fruit[0]);
// // // // console.log(fruit[2]);


// // // // console.log(fruit[fruit.length-2]);


// // // // // 2. object - {}


// // // // let All = {
// // // //     frutiVal :  ["apple","banana","cherry","pineApple","orange"],
// // // //     vegVal   :  ["tomoto","brinjal"],
// // // //     thing    :  "RC car"
// // // // }


// // // // console.log(All.frutiVal[0]);
// // // // console.log(All.frutiVal[3]);
// // // // console.log(All.thing);



// // // // // operator 

// // // // // 1. Arithmetic operator 


// // // // // meaning                   operator 


// // // // // addition                      + 

// // // // console.log(10 + 20);

// // // // // subraction                    -

// // // // console.log(20 - 10);

// // // // // multiplication                *

// // // // console.log(10 * 20);

// // // // // division                      /

// // // // console.log(10 / 10);


// // // // // modulus                      %

// // // // console.log(10 % 10);


// // // // // Exponencial                 **


// // // // console.log(5 ** 3);       // 5 ^ 3 = 5 * 5 * 5 = 125


// // // // //  increament                ++ = +1 

// // // // // post inc                   var ++ 
// // // // // pre  inc                   ++  var

// // // // // decreament                 -- = -1 

// // // // // post dec                    var --
// // // // // pre  dec                    --  var


// // // // // example 


// // // // let z1 = 5

// // // // ++z1

// // // // console.log(z1);

// // // // console.clear();

// // // // // your seaching element first find in variable side means. you can calculate that value side yet variable.

// // // // let z2 = 2     // null

// // // //     z2 = --z2  // +1+2 = 3

// // // //     console.log("z2 :", z2);


// // // // // your seaching element first find in value side means. you can calculate that entair value.

// // // // let z3 = 4   // null

// // // // let z4 = ++z3 // ++4

// // // // console.log("z3 :",z3); // 5
// // // // console.log("z4 :",z4); // 5

    


// // // // // Assignment operator 

// // // // let val = 20
// // // // let additionVal = 100

// // // //     // val = val + additionVal

// // // //     val %= additionVal

// // // //     console.log(val);
    




// // // // // comparision operator 


// // // // // meaning         operator           example          result 


// // // // // lessThen           <                  5 < 4           false

// // // // // greaterThen        >                  5 > 4           true 

// // // // // lessThenEq         <=                 5 <= 5           true

// // // // // greaterThen        >=                 10>=9            true

// // // // // loosyTypeEq        ==                 10 == "10"       true

// // // // // loosyNotEq         !=                 10 != "10"       false

// // // // // strictlyTypeEq     ===                10 === "10"      false

// // // // // strictlyNotEq      !==                10 !== 10        false





// // // // // example :- 


// // // // console.log(10 === 10);   // true
// // // // console.log(10 !== "10"); // true
// // // // console.log(10 == "10");  // true
// // // // console.log(10 != "10");  // false


// // // // // Logical Operator 


// // // // // AND    - &&

// // // // // true && true && true = true 

// // // // // false && true && true = false


// // // // // OR     - ||


// // // // // false || false || false = false 

// // // // // true  || false || false = true


// // // // // NOT    - !


// // // // // !(true) = false , !(false) = true 

// // // // console.log("logical operator");


// // // // // Question 1
// // // // console.log(25 > 15 && 10 < 20);  // true

// // // // // Question 2
// // // // console.log(50 <= 40 || 30 === 30); // true

// // // // // Question 3
// // // // console.log(!(100 > 50));  // false

// // // // // Question 4
// // // // console.log(20 == "20" && 15 !== "15"); // true

// // // // // Question 5
// // // // console.log(45 >= 45 || 10 > 100); // true

// // // // // Question 6
// // // // console.log(75 != "75" || 25 < 30); // true

// // // // // Question 7
// // // // console.log(60 === "60" && 90 >= 90); // false

// // // // // Question 8
// // // // console.log(!(35 <= 35) || 80 > 60);  // true

// // // // // Question 9
// // // // console.log((40 > 20 && 15 < 10) || 50 === 50); // true

// // // // // Question 10
// // // // console.log((70 !== "70") && !(25 > 30)); // true




// // // // console.clear();


// // // // // Concatination  +


// // // // let y1 = "spider"
// // // // let y2 = "man"

// // // // console.log(y1 + y2);


// // // // // Template string


// // // // console.log(`${y1}${y2}`);



// // // // console.clear();




// // // // // Type Casting 


// // // // // 1. Implicit Type casting




// // // // // String - string anything string

// // // // console.log("string type casting");

// // // // console.log(typeof("hello" + "hello"));
// // // // console.log(typeof("hello" + 12));
// // // // console.log(typeof("hello" + true));
// // // // console.log(typeof("hello" + undefined));
// // // // console.log(typeof("hello" + null));

// // // // console.log(typeof("hello" + [1,2]));
// // // // console.log(typeof("hello" + {k:4}));


// // // // // number 

// // // // console.log("number type casting");

// // // // console.log(typeof(12 + "hi"));
// // // // console.log(typeof(12 + 12));
// // // // console.log(typeof(12 + true));
// // // // console.log(typeof(12 + undefined));
// // // // console.log(typeof(12 + null));

// // // // console.log(typeof(12 + [1,2]));
// // // // console.log(typeof(12 + {h:5}));


// // // // // boolean 

// // // // console.log("boolean type casting");

// // // // console.log(typeof(true + "hello"));
// // // // console.log(typeof(true + 5));
// // // // console.log(typeof(true + true));
// // // // console.log(typeof(true + undefined));
// // // // console.log(typeof(true + null));

// // // // console.log(typeof(true + [1,2]));
// // // // console.log(typeof(true + {k:5}));


// // // // console.clear();


// // // // // 2. Explicit Type Casting


// // // // // constractor - Number

// // // // console.log(11 + Number("11"));


// // // // console.log(Number());
// // // // console.log(Number(""));
// // // // console.log(Number("hi"));
// // // // console.log(Number("1234"));
// // // // console.log(Number(1));
// // // // console.log(Number(true));
// // // // console.log(Number(false));
// // // // console.log(Number(undefined));
// // // // console.log(Number(null));
// // // // console.log(Number([123,67]));
// // // // console.log(Number({j:8}));


// // // // // Boolean constractor


// // // // console.log(Boolean());
// // // // console.log(Boolean(""));
// // // // console.log(Boolean("abc"));
// // // // console.log(Boolean("1234"));
// // // // console.log(Boolean(0));
// // // // console.log(Boolean(-1));
// // // // console.log(Boolean(778));
// // // // console.log(Boolean(true));
// // // // console.log(Boolean(false));
// // // // console.log(Boolean(undefined));
// // // // console.log(Boolean(null));
// // // // console.log(Boolean([1,2]));
// // // // console.log(Boolean({h:4}));



// // // // console.clear();


// // // // // Flow control Statement



// // // // // 1. conditional statement

// // // // // 1. if statement 

// // // // // if(condition){// statement}

// // // // // if inside you gave the condition if true = allow code, condition if false = not allow inside.




// // // // if(!5){
// // // //     console.log("welcome");
// // // // }

// // // // console.log("hello everyone");



// // // // // 2. if else statement

// // // // // if(condition){statement}else{statement}

// // // // // condition = true allow the code in if inside. 
// // // // // condition = false allow the code in else inside . 

// // // // let voteAge = 17

// // // // if(voteAge>=18){
// // // //     console.log("we can vote");
    
// // // // }else{
// // // //     console.log("we can't vote");
    
// // // // }


// // // // // 3. else if statement

// // // // let hour = 28


// // // // if(hour>=1 && hour <= 6){
// // // //     console.log("early morning");
    
// // // // }else if(hour >=7 && hour <= 12){
// // // //     console.log("good morning");
    
// // // // }else if(hour >= 13 && hour <= 16){
// // // //     console.log("good afternoon");
    
// // // // }else if(hour >= 17 && hour <=19){
// // // //     console.log("good evening");
    
// // // // }else if(hour >= 20 && hour <= 24){
// // // //     console.log("good night");
    
// // // // }else{
// // // //     console.log("time invalid");
    
// // // // }


// // // // // 4. nested if statement


// // // // // // Army selection application 

// // // // // let age =  prompt("enter your age")
// // // // // let height =   prompt("enter your height give cm value")
// // // // // let weight =  prompt("enter your weight give kg value")


// // // // // if(age>=18){
// // // // //     if(height >= 175){
// // // // //         if(weight >= 75){
// // // // //             alert("your selected congradulation");
            
// // // // //         }else{
// // // // //             console.log("your weight is not enough");
            
// // // // //         }
// // // // //     }else{
// // // // //         console.log("your height is not enough");
        
// // // // //     }
// // // // // }else{
// // // // //     console.log("your age is not enough");
    
// // // // // }



// // // // // 5. switch statement


// // // // // switch (condition) {
// // // // //     case value: statement
        
// // // // //         break;

// // // // //     default: statement
// // // // //         break;
// // // // // }



// // // // let dayNumber = 50

// // // // switch(dayNumber){
// // // //     case 1 : console.log("monday"); break;
// // // //     case 2 : console.log("tuesday"); break;
// // // //     case 3 : console.log("wednesday"); break;
// // // //     case 4 : console.log("thursaday"); break;
// // // //     case 5 : console.log("friday"); break;
// // // //     case 6 : console.log("saturday"); break;
// // // //     case 7 : console.log("sunday"); break;

// // // //     default: console.log("check your number");
    
    
// // // // }








// // // // // 2. looping statement 




// // // // console.log(1);
// // // // console.log(2);
// // // // console.log(3);
// // // // console.log(4);
// // // // console.log(5);



// // // // // for loop 

// // // // // for(intialization ; condition ; iteration){
// // // // //     statement
// // // // // }

// // // // for(let a = 1 ; a <= 5 ; a++){
// // // //     console.log("for loop",a); // 1 , 2 ,3 , 4,5
// // // // }


// // // // // a = 1 ; 1 <= 5 = true ; 1++ = 2
// // // // // a = 2 ; 2 <= 5 = true ; 2++ = 3
// // // // // a = 3 ; 3 <= 5 = true ; 3++ = 4
// // // // // a = 4 ; 4 <= 5 = true ; 4++ = 5
// // // // // a = 5 ; 5 <= 5 = true ; 5++ = 6
// // // // // a = 6 ; 6 <= 5 = false.

// // // // // while loop 


// // // // let val1 = 5       // 5 // 4 // 3 // 2 // 1 // 0  // -1

// // // // while(val1 >= 10){  // -1 >= 0, = false

// // // //     console.log("while loop ",val1); // 5 , 4 , 3 , 2 , 1 , 0 

// // // //     val1-- // 5-- = 4 , 4-- = 3 , 3-- = 2 , 2--= 1 , 1-- = 0 , 0-- = -1
    


// // // // }


// // // // // do while loop

// // // // let val2 = 5 

// // // // do{
// // // //     console.log("do while ",val2);

// // // //     val2--
    
// // // // }

// // // // while(val2>=10)



// // // // //  for of loop  - string , array , function

// // // // // for(declration of variable){
// // // // //     console.log(declration name);
    
// // // // // }


// // // // let str = "javascript"
// // // // let arr = ["hello","hi","welcome","namaste"]

// // // // for(let a of arr){
// // // //     console.log(a);
    
// // // // }


// // // // //  for in loop  - object


// // // // // let obj = {
// // // // //     name1 : "kamal",
// // // // //     role  : "trainer",
// // // // //     sub   : "react js"
// // // // // }


// // // // // for(let b in obj){
// // // // //     console.log(b , obj[b]);
    
// // // // // }



// // // // // Function 



// // // // // syntex :- 


// // // // // function one(parameter){
// // // // //     statement 
// // // // //     return 
// // // // //     yield
// // // // // }

// // // // // one()


// // // // function one(){

// // // //     console.log("batch36");
    
// // // // }

// // // // one()



// // // // function two(){

// // // //     console.log("hello");

// // // //     for(let i = 1; i <= 10 ; i++){
// // // //         console.log(i);
        
// // // //     }


// // // //     if(true){
// // // //         console.log("welcome");
        
// // // //     }
    
// // // // }









// // // // function three(a,b,c){

// // // //     console.log(a);
// // // //     console.log(b);
// // // //     console.log(c);
    
    
    

// // // // }

// // // // three("hello","welcome","batch36")






// // // // function clgForm(name,department,cgpa){
// // // //     console.log("name :",name);
// // // //     console.log("department :",department);
// // // //     console.log("cgpa :",cgpa);
    
// // // // }

// // // // clgForm("kamal","ECE",8)
// // // // clgForm("praveen","ECE",7)



// // // // let employeeDetials = {
// // // //     name1 : "livin",
// // // //     department : "ECE",
// // // //     cgpa       : 9

// // // // }



// // // // function four(){
// // // //     console.log(employeeDetials.name1);
    
// // // // }

// // // // four()







// // // // scope


// // // // var - global scope
// // // // let - block scope
// // // // const - block scope


// // // function scopeCheck(){
// // //     if(true){

// // //         var g1 = "global scope"
// // //         let g2 = "block scope"
// // //         const g3 = "block scope1"

// // //         console.log(g3);
// // //         console.log(g2);
// // //     }

// // //     console.log(g1);
    
    
// // // }

// // // scopeCheck()



// // // // hoisting 


// // // console.log(d1);
// // // var d1 = "one"



// // // let d2 = "two"
// // // console.log(d2);


// // // const d3 = "three"
// // // console.log(d3);










// // // // Types Of function 


// // // // Named function 

// // // named("named function")
// // // function named(parameter){

// // //     console.log(parameter);
    

// // // }



// // // // Annonymous function 

// // // var Annonymous = function(parameter){
// // //     console.log(parameter);
    
// // // }

// // // Annonymous("Annonymous function")


// // // // Arrow function

// // // var Arrow = (parameter)=>{
// // //     console.log(parameter);
    
// // // }
// // // Arrow("Arrow function")




// // // // IIFE - self invoke function


// // // (function(dress,discount){
// // //     alert(`sale going on ${dress}, discount offer ${discount}%`);
    
// // // // })("jeans",50)



// // // // Higherorder function callback function


// // // function function1(){
// // //     console.log("higher order fucntion");
    
// // // }

// // // function function2(){
// // //     console.log("callback function");
    
// // // }


// // // function1(function2())



// // // // generator function 


// // // function* gen(){
// // //     yield "10% cashback"
// // //     yield "100% cashback"
// // //     yield "40% cashback"
// // //     yield "50% cashback"
// // //     yield "better luck mext time"
// // // }

// // // let genVal = gen()

// // // console.log(genVal.next().value);
// // // console.log(genVal.next().value);
// // // console.log(genVal.next());
// // // console.log(genVal.next());
// // // console.log(genVal.next());


// // // if (genVal.next().done) {
// // //   console.log("value fully done");
// // // }




// // // // return 

// // // function five(){
// // //     return("hi");
    
// // // }

// // // let dd = five()

// // // console.log(dd);



// // // function six(){

// // //     console.log(dd);
    

// // // }

// // // six()






// // // // unCurrying Stracture 


// // // function hello(a,b,c){
// // //     console.log(a+b+c);
    
// // // }


// // // hello(10,20,30)




// // // // currying stracture


// // // function a(a){
// // //     return function(b){
// // //         return function(c){
// // //             console.log(a+b+c);
            
// // //         }
// // //     }
// // // }

// // // a(10)(20)(30)












// // // function scope(){
// // //     if(true){
// // //         var h = 12
// // //         let h1 = 13
// // //         const h2 = 14

        
// // //         console.log(h2);
// // //     }
// // // }

// // // scope()


// // // console.clear();





// // // // dataStracture 


// // // // spread opearator 


// // // // array spread operator 


// // // // [...]


// // // let arr1 = [1,2,3,4]
// // // let arr2 = [5,6,7,8]


// // // let TotalArr = [...arr1,...arr2,9,10]

// // // console.log(TotalArr);


// // // // object spread operator

// // // // {...}


// // // let obj1 = {
// // //     name1 : "a",
// // //     role  : "trainee",
// // //     salary: 100000
// // // }

// // // let obj2 ={
// // //     name11 : "b",
// // //     role1  : "developer",
// // //     salary1: 400000
// // // }


// // // let TotalObj = {...obj1,...obj2}

// // // console.log(TotalObj);


// // // // rest operator

// // // // (...)

// // // function a3(a,b,...c){

// // //     console.log(a + b + c[0]);

// // //     console.log(c);
    
    

  
   
    

// // // }

// // // a3(1,2,3,4,5,6,7,8,9)



// // // // Destracture


// // // // array destracture 


// // // let a4 = [1,2,3,4]


// // // let b1 = a4[0]
// // // let b2 = a4[1]
// // // let b3 = a4[2]
// // // let b4 = a4[3]

// // // console.log(b1 + b1 + b2 + b4 + b4);


// // // // destracture 


// // // let [c1,c2,c3,c4] = a4

// // // console.log(c1 + c1 + c2 + c4 + c4);



// // // // nested Array 

// // // let a5 = [1,2,3,[4,5,6,[7,8,[9]]]]

// // // let d1 = a5[0]
// // // let d2 = a5[1]
// // // let d3 = a5[2]
// // // let d4 = a5[3][0]
// // // let d5 = a5[3][1]
// // // let d6 = a5[3][2]
// // // let d7 = a5[3][3][0]
// // // let d8 = a5[3][3][1]
// // // let d9 = a5[3][3][2][0]

// // // console.log(d1,d2,d3,d4,d5,d6,d7,d8,d9);


// // // let [e1,e2,e3,[e4,e5,e6,[e7,e8,[e9]]]] = a5

// // // console.log(e1,e2,e3,e4,e5,e6,e7,e8,e9);



// // // // object destracture 


// // // let obj = {
// // //     name2 : "john",
// // //     role  : "dev ops",
// // //     salary: 700000
// // // }


// // // let g1 = obj.name2
// // // let g2 = obj.role
// // // let g3 = obj.salary


// // // console.log(g1,g2,g3);


// // // let {name2 , role , salary} = obj

// // // console.log(name2,role , salary);


// // // console.clear();





// // // // array advance concept 



// // // let arr = [1,2,3,4,5,"hello",true,undefined,null,[3,4],{k:5}]

// // // console.log(arr);
// // // console.log(arr[0]);

// // // console.log(arr[arr.length-1]);


// // // // homogenious

// // // // hetrogenious 

// // // // flexible


// // // // adding method - you can add multiple value.
// // // // remove method - you can remove single value.


// // // // array manipulation method 

// // // let ab = [1,2,3]
// // // // 1. push()
// // // // we can add the value array last side - add
// // // ab.push(4,5,6,7)
// // // // 2. pop()
// // // // we can remove the value array last side - rm

// // // ab.pop()


// // // // 3. shift()
// // // // we can remove the value array first side - rm

// // // ab.shift()


// // // // 4. unshift()
// // // // we can add the value array first side - add
// // // ab.unshift(0,1)


// // // console.log(ab);




// // // // 5. splice(// starting Index , // delete count , // adding value) 


// // // let h1 = [1,2,3,40,50,60,7,8,9,10]

// // // h1.splice(3,3,4,5,6)

// // // console.log(h1);


// // // console.clear();



// // // // Array merge method



// // // // concat

// // // let ar1 = [1,2,3,4]
// // // let ar2 = [5,6,7,8]

// // // let totalAr = ar1.concat(ar2)

// // // console.log(totalAr);


// // // // slice


// // // let ad1 = [1,2,3,40,50,60,7,8,9,10]

// // // let sliceval1 = ad1.slice(3,6)  // si , ei + 1


// // // console.log(sliceval1);


// // // // fill


// // // let ad2 = [1,2,3,4] // 1,2,3,"four"

// // // ad2.fill("four",3,4) // value , si , ei + 1

// // // console.log(ad2);


// // // // includes


// // // let ad3 = [5,665,3,23,776,54,2,1]

// // // let includes1 = ad3.includes(51)

// // // console.log(includes1);


// // // // indexOf()


// // // let ad4 = [1,2,3,4,5,4,3,2,1]

// // // let indexOf1 = ad4.indexOf(3,3) // "value", "from index"

// // // console.log(indexOf1);


// // // // lastIndexOf()

// // // let lastIndexOf1 = ad4.lastIndexOf(3,5)

// // // console.log(lastIndexOf1);




// // // // // reverse()

// // // // console.log(sort1.reverse());


// // // // sort()

// // // let ad6 = [2000,3,9,13445,7,8] /// 2.000 < 3

// // // let sort1 = ad6.sort()

// // // console.log(sort1);


// // // // flat

// // // let ad7 = [1,2,[4,5,[7,8,[9]]]]

// // // console.log(ad7.flat(Infinity));


// // // console.clear();


// // // // Array higher order method

// // // let games = ["COD","PUBG","COC","FF","NFS"]


// // // // function one(){
// // // //     console.log("1");
    
// // // // }

// // // // function two(){
// // // //     console.log("2");
    
// // // // }

// // // // one(two())


// // // // forEach()

// // // let newForeach = games.forEach((currentElement,indexNumber,TotalArray)=>{
// // //     return(currentElement);
    
      
// // // })

// // // console.log(newForeach);



// // // // map()

// // // let newMap = games.map((c,i,t)=>{

// // //     return(c);
    
    
    
// // // })

// // // console.log(newMap);


// // // // filter()

// // // let employee = [
// // //     {name : "a" , salary : 130000},
// // //     {name : "b" , salary : 580000},
// // //     {name : "c" , salary : 130000},
// // //     {name : "d" , salary : 290000},
// // //     {name : "e" , salary : 150000}
// // // ]


// // // let newFilter = employee.filter((c,i,t)=>{

// // //     return c.salary <= 150000

// // // })

// // // console.log(newFilter);


// // // // find()

// // // let newFind = employee.find((c,i,t)=>{

// // //     return c.salary <= 150000;

// // // })

// // // console.log(newFind);

// // // employee = [
// // //   { name: "a", salary: 130000 },
// // //   { name: "b", salary: 580000 },
// // //   { name: "c", salary: 130000 },
// // //   { name: "d", salary: 290000 },
// // //   { name: "e", salary: 150000 },
// // // ];

// // // // reduce()


// // // let newReduce = employee.reduce((acc,c,i,t)=>{

// // //     return acc + c.salary

// // //     //      0  + 13  = 13
// // //     //      13 + 58  = 71
// // //     //      71 + 13  = 84
// // //     //      84 + 29  = 113
// // //     //      113 + 15 = 128

// // //     //      128 + null = 128

// // // },0) // 13 // 71 // 84 // 113 // 128

// // // console.log(newReduce);



// // // // some() - or 

// // // let some1 = [1,2,3,4]

// // // let someVal = some1.some((c,i,t)=>{

// // //     return  c % 2 == 0

// // //             // 1 % 2 == 0 false 
// // //             // 2 % 2 == 0 true 
// // //             // 3 % 2 == 0 false
// // //             // 4 % 2 == 0 true 

// // //             // false || true || false || true = true

// // // })

// // // console.log(someVal);

// // // // every() - and


// // // let every1 = [2,2,2,2]

// // // let everyVal = every1.every((c,i,t)=>{

// // //     return i % 2 == 0 

// // //         // 0 % 2 == 0   true
// // //         // 1 % 2 == 0   false    

// // // })

// // // console.log(everyVal);





// // // // arr to str 


// // // // toString()

// // // let ab1 = [1,2,3]

// // // console.log(ab1.toString());


// // // // join()

// // // console.log(ab1.join("hello"));


// // // // sort()


// // // let aa = [1,34,2,678,986,22,1435]


// // // let sortVal = aa.sort((a,b)=>{

// // //     return b - a

// // // })

// // // console.log(sortVal);


// // // console.clear();



// // // // string advance concept

// // // let str = "javascript"
// // // // charAt(),  index   -- >   value

// // // console.log(str.charAt(2));


// // // // charCodeAt(),  index  -- > asscii value

// // // console.log(str.charCodeAt(5));


// // // // length, 

// // // console.log(str.length);



// // // // slice(), 
// // // str = "javascript";


// // // console.log(str.slice(2,5));


// // // // toUpperCase(), 

// // // str = "Javascript";

// // // console.log(str.toUpperCase());


// // // // toLowerCase(), 

// // // console.log(str.toLowerCase());


// // // // trim(),

// // // str = " javascript ";

// // // console.log(str.trim()[0]);
// // // console.log(str.trimStart());
// // // console.log(str.trimEnd());


// // // // indexOf(), v -- > i

// // // str = "javascriapt";

// // // console.log(str.indexOf("a",2)); // v , fI


// // // // lastIndexOf()

// // // console.log(str.lastIndexOf("a",7));



// // // // replace(),

// // // str = "javascriptjava";

// // // console.log(str.replace("java","python")); //java , // python 
// // // console.log(str.replaceAll("java","python")); //java , // python 



// // // // includes(),
// // // str = "javascript";

// // // console.log(str.includes("z"));

// // // // startsWith(), 

// // // console.log(str.startsWith("J"));

// // // // endsWith()

// // // console.log(str.endsWith("t"));



// // // // split(), 

// // // str = "java-script";

// // // console.log(str.split("s"));


// // // console.clear();



// // // // Date()


// // // let data1 =new Date()

// // // console.log(data1);


// // // // get()

// // // // getFullYear()

// // // console.log(data1.getFullYear());

// // // // getMonth()

// // // console.log(data1.getMonth());

// // // // getDate()

// // // console.log(data1.getDate());

// // // // getDay()

// // // console.log(data1.getDay());


// // // // getHours()

// // // console.log(data1.getHours());


// // // // getMinutes()

// // // console.log(data1.getMinutes());

// // // // getSeconds()

// // // console.log(data1.getSeconds());



// // // // local data 


// // // // time()

// // // console.log(data1.toLocaleTimeString());


// // // // date()

// // // console.log(data1.toLocaleDateString());

// // // // both

// // // console.log(data1.toLocaleString());



// // // console.clear();












// // // // set()


// // // let data2 =new Date()
// // // console.log(data2);



// // // // setFullyear()

// // // data2.setFullYear(2003)

// // // console.log(data2);

// // // // setMonth()

// // // data2.setMonth(0)

// // // console.log(data2);

// // // // setDate()

// // // data2.setDate(30)

// // // console.log(data2);

// // // // setHours()

// // // data2.setHours(12)

// // // console.log(data2);

// // // // setMinutes()

// // // data2.setMinutes(12)
// // // console.log(data2);


// // // // setSeconds()

// // // data2.setSeconds(12)

// // // console.log(data2);


// // // // timezone


// // // console.log(data1.toLocaleString("en-IN", {
// // //   timeZone: "America/New_York",
// // // }));


// // // console.clear();


// // // // birthDay Finder


// // // // let year =  prompt("Enter your Birthday year")
// // // // let month =  prompt("Enter your Birthday month use number")
// // // // let date  = prompt("Enter your Birthday date")


// // // // let dd1 = new Date()

// // // // dd1.setFullYear(year)
// // // // dd1.setMonth(month-1)
// // // // dd1.setDate(date)

// // // // let day = dd1.getDay()

// // // // let dayName = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"]
// // // // alert(dayName[day]);



// // // console.log("hi");
// // // console.log("hello");



// // // // Async 



// // // // setTimeOut()

// // // // setTimeout(()=>{
// // // //     console.log("welcome");
    
// // // // },5000)

// // // // setTimeout(()=>{
// // // //     console.log("batch36");
    
// // // // },2000)

// // // // setInterval()


// // // // setInterval(()=>{
// // // //     let clock = new Date()

// // // //     console.log(clock.toLocaleTimeString());
    
    
// // // // },1000)


// // // // let hh = setInterval(()=>{
// // // //  console.log("welcome");
 
// // // // },1000)



// // // //     setTimeout(()=>{
// // // //          clearInterval(hh);
// // // //     },5000)


// // // // Promise()


// // // // API = Application programmable Interface

// // // // fetch()

// // // // resolve state       successfull data       .then()

// // // // reject state        error data             .catch()

// // // // bending state       coming data            .finally()



// // // let api = "https://fakestoreapi.com/products/"

// // // fetch(api).then((data)=>{

   

// // //     return data.json()
    

// // // })

// // // .then((data1)=>{
// // //     data1.forEach((c,i,t)=>{
// // //         console.log(c.title);
        
// // //      })
     
// // // })

// // // .catch((error)=>{

// // //     console.warn(error);
    

// // // })

// // // .finally(()=>{
// // //     console.log("data fetch all done");
// // //     console.clear();
    
    
// // // })




// // // DOM -  Document Object Model


// // // Selecting method 


// // // getElementByTagname()

// // let tag1 = document.getElementsByTagName("h1")

// // console.log(tag1);


// // // getElementByClassNames()

// // let class1 = document.getElementsByClassName("one")

// // console.log(class1);

// // // getElementById()


// // let id1 = document.getElementById("two")

// // console.log(id1);



// // // querySelector()


// // // tag 

// // let tag2 = document.querySelector("h2")

// // console.log(tag2);


// // // class

// // let class2 = document.querySelector(".second")

// // console.log(class2);

// // // id


// // let id2 = document.querySelector("#theird")

// // console.log(id2);


// // // querySelectorAll()


// // let h3All = document.querySelectorAll("h3")

// // console.log(h3All);










// // // Traversing method 


// // parent select method

// let child1 = document.querySelector(".child1")

// console.log(child1);
// console.log(child1.parentElement); // parentElement




// // child select method

// let parent = document.querySelector(".parent")

// console.log(parent);
// console.log(parent.firstElementChild);// firstElementChild
// console.log(parent.lastElementChild);//lastElementChild




// // sibiling select method

// let child2 = document.querySelector(".child2")

// console.log(child2);
// console.log(child2.nextElementSibling);// nextElementSibiling

// let child3 = child2.nextElementSibling

// console.log(child3.previousElementSibling);







// // // Manipulation method


// // input tag inside manipulate - value.

// // expact input tag inside manipulate - 1. innerText , 2. innerHTML , 3. textContent.



let input = document.querySelector("input")

input.value = "hello"


// innerText 

let h1 = document.querySelector("h1")

h1.innerText = "welcome"

// textContent 

let h2 = document.querySelector("h2")

h2.textContent = "batch36"


// innerHTML 

// let h3 = document.querySelector("h3")

// h3.innerHTML = `<h5>hghjg</h5>
// <h1>hihiguyguy</h1>
// <p>uyguygfgtft</p>
// <img src="${"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgdPr1sNKY1XbQBiPM42BAOoYIgekGJOlP2k8o4Tpc5g&s=10"}"/>`





// EventHandler 



let h4  = document.querySelector("h4")


function one(){

    h4.innerText = "hello, Good Mornig."

}






// EventListner

let btn = document.querySelector(".btn")

let h5  = document.querySelector("h5")


btn.addEventListener("click",()=>{
    h5.innerText = "welcome back"
})





// style 

let color = document.querySelector(".color")

color.style.color = "red"
color.style.fontSize = "50px"


// add attributes 

let ss = document.querySelector(".ss")

ss.setAttribute("id","aa")


// create html collection (tag)


let ol = document.querySelector("ol")

let li = document.createElement("li")

li.innerText = "spiderman"


// one tag inside if u want call another tag - append


ol.append(li)


// remove


let bb = document.querySelector(".bb")

bb.remove()