//Syntax for declaring variables in JavaScript
//var
var a = 13;
console.log(a);
//or
var a; //var can be declared without initialization
a = 15;
console.log(a);

//let

let b = 20;
console.log(b);
b = 25;//let can be reassigned a new value 
console.log(b);
// let b; // This will give an error because we cannot redeclare a variable declared with let in the same scope.
let c;
c = 28; // This is valid because we are declaring the variable c and then assigning it a value later.
console.log(c);

//const

const d = 30;
console.log(d);
// d = 39;
// console.log(d); // This will give an error because we cannot reassign a value to a constant variable.
// const e;
//e = 35; // This will give an error because we cannot declare a constant variable without initializing it with a value.


//----------------------------------------------------------

//Global,Function and Block Scope
//var
var x = 10; // Global variable
function ABC(){
    console.log(x);
    x = 20;// Modifying the global variable x inside the function ABC
    var y = 30;// Local variable, oonly can be accessed inside the function ABC
}
ABC();
console.log(x); // This will print 20 because the variable x is in the global scope and can be accessed and modified from anywhere in the code.
//console.log(y); // This will give an error because the variable y is declared inside the function ABC and is not accessible outside of it.
//===========
//let and const (function and block scope)

function DEF(){
    let m = 40; // Local variable, only can be accessed inside the function DEF
    const n = 50; // Local variable, only can be accessed inside the function DEF
    console.log(m);
    console.log(n);
}
DEF();
//console.log(m); // This will give an error because the variable m is declared inside the function DEF and is not accessible outside of it.
//console.log(n); // This will give an error because the variable n is declared inside the function DEF and is not accessible outside of it.
//----------------------------------------

//---------Hoisting--------
//var
console.log(p); // This will print undefined because of hoisting. The declaration of the variable p is hoisted to the top of the scope, but its initialization is not.
var p = 60;
console.log(p); // This will print 60 because the variable p has been initialized with the value 60.
//let and const
 //console.log(q); // This will give an error because the variable q is declared with let and is not hoisted.
let q = 70;
console.log(q); // This will print 70 because the variable q has been initialized with the value 70.
// console.log(r); // This will give an error because the variable r is declared with const and is not hoisted.
 const r = 80;
 console.log(r); // This will print 80 because the variable r has been initialized with the value 80.
