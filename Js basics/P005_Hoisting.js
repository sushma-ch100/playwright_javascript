/*
what is hoisting in java script 
- Hoisting is javascript's default behaviour of moving declarations to the top of the current scope(either to the golbal scope or
functional scope) before code execution
- In other words variables and functions declarations are processed before any code is executed so you can use them even before they appear
in the code
two phases of hoisting
1. creation phase- memory is allocated for variables and functions
2. execution phase - code runs line by line
During creation phase javascript hoists
* variables declarations
* function declarations
*/
console.log("=============variable hoisting=============")
var x;
console.log(x);
var x=5; 
console.log(x);
/* explaination when code gets executed line by line var x is declared but not initialised so it is undefined 
but in next line x is re-assigned with a value but it is doesn't get executed neither show's an error 
In declaration and function declarations var are fully hoisted and it can store value as undefined before execution of code 

In case of Let, const, function exepressions are also hoisted but they never gets initialised during creation phase
they stay in temporal dead zone. before initialisation if you call these they throws error 

Temporal dead zone is the time between when a variable is hoisted and when it is initialised in the code. during this period, accessing
the variable will throw a reference error -even through the variable exists in memory.
*/ 

/*let m; // when executed this line shows an error 
console.log(m);
let m=10; */ 
console.log("=============functions hoisting=============")

// function declarations are fully hoisted but function experessions are not fully hoisted 
testRegister();
function testRegister()
 {
    console.log("test login feature....")
 }
console.log("function expressions")
 //testlog(); throws a cannot access testlog error
let testlog=function() // anonymous functions 
{
     console.log("test login feature....")
}
//test3(); Cannot access 'test3' before initialization
let test3=()=>{ console.log("arrown function is calling....")} // arrow expressions 
console.log(typeof test3); 