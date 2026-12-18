/* functions : to perform functionality group of statement we define within functions 
In js we have 2 different types of functions 
1. function declaration 
syntax : function show()
    { -----
      -----
    }
      show();
2. function expression 
  i. anonymous function : function without a name 
  ii. arrow function : short-hand function

*/
console.log('======global scope ========');
console.log('=========function declaration========')
function test()
{
    console.log("this is function calling.... ")

}
test(); //call
console.log(typeof test); //function

console.log('=========anonymous function Model syntax========')
let test2= function()
{
    console.log("anonymous function is calling....")

}
test2();
console.log(typeof test2); //function

console.log('=========arrow function Model syntax========')

let test3=()=>{ console.log("arrown function is calling....")}
test3();
console.log(typeof test3);

console.log('======calling global scope variable inside a function========');
var fname='sushma';
let emaiId='sushma100@gmail.com';
const loc='us';

function show()
{
  console.log('first name is ', fname,'email id is '+ emaiId, 'location is '+ loc);
} 
show();
console.log('======functional scope ========');
function show2()
{
    var browserName="chrome";
    let browserVersion=159.56;
    const vName="HP";
    console.log("browser name "+ browserName + 'browserVersion is '+browserVersion+'vName is ', vName)
}
show2(); //call
//console.log("browser name "+ browserName + 'browserVersion is '+browserVersion+'vName is ', vName) cannot call local declared variables out of the function 
//Functional scope is applicable for var type 

console.log('=======Block scope=======')
//if block
if(true)
{
  let tool1="selenium"
  let tool2="playwright"
  console.log(tool1);
  console.log(tool2);
}
 //console.log(tool1);  cannot access the variable as it is declared within the block func()
// console.log(tool2); cannot access the variable as it is declared within the block func()

var x=10;
 if(true)
 {
    var x=20; // here x declared globally gets re-assigneed to x=20 then prints 20
 }
 console.log(x) 

 let y=10;
  if(true)
 {
    let y =20; // let in block scope does re-declaration but not re-initialisation so y returns 20 for function o/p 
    console.log(y);
 }
 console.log(y) ; // returns 10 as let variable cannot be re-assigned or re-initialised.

 const z=10;
 if(true)
 {
    const z=20 // constant is allowd in block so z is initialsed with 20 but not got re-initialised
    console.log(z) //returns 20
 }
 console.log(z) //returns 10 

console.log("======predicting o/p======");

var a = 10;
console.log(a) //10

function test1() {
    var a = 20;
    console.log(a); //20

    if (true) {
        var a = 30;
        console.log(a); // var does't consider block //30
    }
    console.log(a); //var a is updated to 30 as it is gloabl and functional scoped 
}
test1();
console.log(a); //10

/*explaination : first global variable c=10 , function variable c is re-assigned to 20 so o/p 20 , 
   block variable c=30 is re-assigned so o/p 30, calling the var c outside block within functional scope is allowed so o/p of c is 30
   finally, a value outside the functional scope is 10.
*/
console.log("======predicting o/p======");
let b=10;
console.log(b); // 10
function test5(){
    let b=20;
    console.log(b); // 20
    if(true){
        let b=30;
        console.log(b); // 30 let is applicable in block scope so we cannot use this value outside
    }
    console.log(b); // 30 is not o/p , o/p is 20 becoz let variable in block is not applicable outside the block scope 
}
test5();
console.log(b); // 10 
