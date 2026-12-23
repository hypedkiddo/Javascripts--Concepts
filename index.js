//This file contains all imporatnt concepts needed in an javascript interview

//Js was intented to run on web browsers
// chrome --> V8 engine
// edge  --> Chakra

//Node  js is built in top of V8 engine which is written in C++


//-------------------------------------------------------------------Primitve types---------------------------------------------------------------
//Primitve data types are String ,Number,Boolean
// Primitive types are basic, immutable values in JavaScript.
// let a = 10;

// let b = a;

// b = 20;

// console.log(a); // 10
// console.log(b); // 20
// What happened here?
// 1. We created a variable a with value 10.
// 2. We assigned a to b.
// 3. JavaScript copied the value of a into b.
// 4. When we changed b to 20, a remained unchanged.

// This is called pass by value.

// One important point: primitive values are immutable. For example, you cannot modify an existing string value itself; operations on strings produce new strings.

//-------------------------------------------------------------------Primitve types---------------------------------------------------------------


// Note:-------Js is Dynamic langauge we can change the value as well as type



//-------------------------------------------------------------------Reference types---------------------------------------------------------------


let course={
    title="naren",
    id=5
}

console.log(course.title) ---> dot Notification
console.log(course['description']) --> bracket notation


//Arrays in js

let numberes=[1,2,3,4];

let courses=["c","java",6,true]; //In js Arrays can be dynamic

console.log(typeof(courses)); ---> Gives as Object

//Some important methods in javascript


//functions in Javascript

// function createCourse(coursename){
//     console.log('creating' + coursename);
// }

// createCourse("Dsa")


//-----------------------------------------------------------------------Hoisting--------------------------------------------------------------------------

//Able to access variables and functions before intializing them or assigning some value to them
// createCourse("Dsa")


// function createCourse(coursename){
//     console.log('creating' + coursename);
// }


// console.log(a) --> gives undefined

// var a=10;

// you may wonder why Javascript has not thrown error here,because Javascript processes the code something like this

// var a;    ----> declaration is hoisted first

// console.log(a) ---> Gives undefined

// a=10      ----> Intialisation happens at original place


// But lets try with let and const

// console.log(a);  ----> Gives Reference error

// let a=10;


// How things go in Background

// let a;   //var a is declared in the scope                    ---Dead zone begins

// console.log(a);

// a=10                                                         -- Dead Zone ends

// console.log(a)                                               -- Now we get the value 10

// Hence , Let and const varaibles are inaccessible in the Temporal Dead Zone


//-----------------------------------------------------------------------Hoisting--------------------------------------------------------------------------