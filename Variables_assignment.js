//Q1.
var a = 10;
var a = 20;
console.log(a); // 20 
// var data type variables can be re-assigned so value of a is 20 

//Q2.
let b = 10;
b = 20;
console.log(b); //20 
// let variables can be re-initialised but cannot be re-declared so a is 20 

//Q3.
const c = 10;
//c = 20;
//console.log(c);
// const variables cannot be re-initialised or re-declared so consolating gives an error 

//Q4.
console.log(d);
var d = 100;
// var identifier can be called before it gets declared as it is full hoisted and holds an undefined value
//  in declarations and functions 

//Q5.
//console.log(e);
let e = 100;
// let identifier is not fully hoisted but they never gets initialised during creation phase
// they stay in temporal dead zone. before initialisation if you call these they throws error 

//Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x); // 20 
// var variables can be re-assigned so value 20 is the o/p 

//Q7.
let y = 10;

if (true) {
    let y = 20;
    console.log(y); // 20 
}
console.log(y); //10 
 // let variables re-declaration is not allowed outside the block so y value is 20 inside the block 
// y value is global value 10 outside the block

// Q8
const user = {
    name: "sushma"
};
user.name = "Reshma";
console.log(user.name);
// const is restricted for re-assignemnt but not for modifying the object properties name is an user object property 
// so consolidated value returns updated name reshma 

//9. Identify the scope of each variable.
var l = 10;
let m = 20;
const n  = 30;
function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();

/*
Identify which variables are:
- Global scope variables. = l,m, n 
- Function scope variables.= aa
- Block scope variables.= bb, cc 

*/

//Q10.
let aa = 100;
function test() {
    let aa = 200;
    console.log(aa); //200
}
test();
console.log(aa); //100 
/*variable shadowing is the variable name used declare in outer scope is the same name used to declare an 
outer scope variable. basically inner scope variable hides the variable temporarily for 
outer scope variable when used within its scope */

//Q11.
function demo() {
    if (true) {
        var aaa = 10;
        let bbb = 20;
        const ccc = 30;
    }
    console.log(aaa);
    //console.log(bbb);
   // console.log(ccc);
}
demo();
//var aaa executes and returns the value as 10
// bbb returns an error as let variables has only block scope they cannot be accessed out of scope 
// compiler runs line by line so ccc never gets executed as bbb runs prior to ccc and returns an error 

//Q12.
var xx = 10;
function outer() {
    var yy = 20;
    function inner() {
        var zz = 30;
        console.log(xx); //10
        console.log(yy); //20 
        console.log(zz); //30 
    }
    inner();
}
outer();

//Q13.Identify and correct the error.

//javascript
let r  = 10;
let q = 20 //let r = 20;

console.log(q); // In javascript re-assignment is allowed for let variables . 

//Q14. Identify and correct the error.
const name = "Priyanka"; // In javascriot while declaring an constant variable it should be initialised as well because const variables doesn't accept re-assignemt.
console.log(name);


/*Q15. Identify and correct the error.

test()
{
    const age = 30;
}

//console.log(age); // scope of const is block scoped we cannot access the const variables which are declared within the function

*/
//Q16.Identify and correct the error.

var x = 10;

function testn() {
    let x = 20;
    x = 30;
    //console.log(x); // here x is already declared with let so this cannot be declared with var within the same function
}
testn();
console.log(x)