console.log("--------DatatypesAssignment--------")
/*1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.
*/
console.log("==================================")
let num1=25;
console.log("this is number",num1);
console.log("type of 25 is ",typeof num1);
console.log("===========")
let name1="JavaScript";
console.log("this course name is "+ name1);
console.log("type of javascript is ",typeof name1)
console.log("===========")
let this_is_boolean = true ;
console.log("this can be either true or false  : ", this_is_boolean);
console.log("type of boolean data type is ", typeof this_is_boolean);
console.log("===========")
let un_defined ;
console.log("this stores undefined value", un_defined);
console.log("this determines the data type of", typeof un_defined);
console.log("===========") 
let num2=null;
console.log( null," is the value in num2");
console.log("data type of num2", typeof num2);
console.log("===========")
let num3=123.45;
console.log("this is",num3);
console.log("type of 123.45 is ", typeof num3);
console.log("===========") 
let num4=12345678901234567890n
console.log("this is",num4);
console.log("type of 12345678901234567890n is ", typeof num4);
console.log("===========") 
let syMbol=Symbol("id")
console.log(syMbol,"is value");
console.log("type is", typeof syMbol);

/*
 2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables
*/ 
console.log("==================================")
let name2="sushma";
console.log("example of string data type ", name2);
console.log("===========") 
let num5=28;
console.log("example of number data type ", name2);
console.log("===========") 
let this_is_boolean2=false;
console.log(this_is_boolean+  "this is boolean data type",);
console.log(this_is_boolean2, "this is boolean data type");
console.log("===========") 
console.log("this data type is ", un_defined);
console.log("===========") 
console.log("num2 is defined as null ", num2);
console.log("===========") 
console.log("this is BigInt data type", num4);
console.log("===========") 
console.log("this is symbol ", syMbol);
console.log("===========") 
let mobile={
    contact:'sushma',
    text:'hello'
} 
console.log("this is an obect ", mobile) 
console.log("==================================")
/*
3. Predict the Output
Without running the code, predict the output:
console.log(typeof 100);  number
console.log(typeof "100"); string 
console.log(typeof true); boolean 
console.log(typeof undefined); undefined 
console.log(typeof null); Null
console.log(typeof 100n); BigInt
*/
console.log("==================================")
/* 
4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.*/

let student={
   name : "sushma",
   age : 25,
   percentage : 90,
   course_completion: true,
   grade: "A+"
}
console.log(student);
console.log(student.name);
console.log(student.age);
console.log(student.percentage);
console.log(student.course_completion);
console.log(student.grade);
console.log("==================================")
 
/*
5.Create two variables:
let userName;
let userEmail = null;
Print both values and their datatypes.
Then answer:
1. What is the difference between undefined and null?
2. What does typeof userName return?
3. What does typeof userEmail return?
4. Why is typeof null considered unusual in JavaScript?
*/

let userName;
let userEmail = null; 
console.log(typeof userName, typeof userEmail); 

/* 1. What is the difference between undefined and null? 
 when A variable is declared but not assigned a value, then the variable returns 
 as undefined 
 When we intentionally assign no value to a variable,
 we can assign null to represent the absence of a value.
*/
// 2. What does typeof userName return? undefined data type 
// 3. What does typeof userEmail return? object data type 
/* 4. Why is typeof null considered unusual in JavaScript ? 
   Null is a primitive data type but typeof null returns as an object (Non-primitive data type ) due to a hystorical bug 
   to maintain the compatibility null still retuns as an object although it is 
   considered as an primitive data since ES06 standard update 
*/ 