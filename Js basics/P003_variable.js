/* what is variable
variable is name of storage location where we can store the data

ways to declare a variable 

1. var (older/not recommended)
2. let (mutable)
3. const (immutable ) 

var 
============
Scope : global+ functional
var redeclaration and reassignment allowed
var is fully hosted 
keyword variableName =value;

let 
========
scope : global+ block 
for mutable data use let
redeclaration is not allowed but reassignment is allowed
let is hoisted but let variable declare in TDZ(temporal dead zone) so before declaration if we try to call that variable 
you will see reference error 
let id=101;

const
========
scope : global+ block 
for immutable data use const
redeclaration is not allowed, reassignment is not  allowed
const is hoisted but const variable declare in TDZ(temporal dead zone) so before declaration if we try to call that variable 
you will see reference error 
const fname="sushma";
==================
Scope :
1. global : variable declared inside java script file and outside any block, any function is called global scope variable
        which we can access everywhere in file 
2. functional : variable declared inside any function then we can access it with in a function is called local or functional scope
3. Block : anything enclosed within curly braces {} is called block scope .
  let and const are first priority.
========================
Re-declaration & re-initialisation
1. Re-declaration: variables declaring with same definition is called as redeclaration
in javascript if it is a var type declaration is allowed 
var id=101;
var id="sushma";
2. re-initialisation: once the var is declared and initialised and then updating its value is called as re-initialisation
 var is allowed for re-initialisation
===========================

*/  
console.log("redeclaration- reinitialisation")
var id=101;
var id=201;
console.log(id);
var id="jay"
console.log(id);
//reassignment 
id =301;
console.log(id);

id="iphone";
console.log(id);
// Note :-let re-declaration is not allowed  & re-assignment is allowed because it is mutable
// declaring same variable using let gives you error but re-assigning it doesn't gives you an error
let toolName="playwright"
// cannot declare block-scoped variable "toolName" let toolName="selenium";
toolName="selenium"; // value updates
console.log(toolName);
toolName="playwright"; // value updates
console.log(toolName)  

console.log('====================')
//const doesn't allow re-declaration and re-initialisation
const VendorName='microsoft';
// cannot redeclare block-scoped variable 'vendorName'
//const VendorName='Hp' gives you error while writting the code for re-declaration
//VendorName="HP";  gives type error for re-assignment or reinitialisation value 
 
/* 
what is difference between let, var, and const
var can be reinitialised and re-assignement is allowed as it is a global and functional scope variable
let can be re-assigned pr re-initialised but it cannot be re-declared as is mutable and only with in the global and block scope.
const cannot be re-declared or re-initialised as it is immutable
No-duplication of variable names for any type of declaration.

*/
console.log('=============scope===========')
var fname='sushma';
let emaiId='sushma100@gmail.com';
const loc='us';

console.log('first name is ', fname,'email id is '+ emaiId, 'location is '+ loc);

