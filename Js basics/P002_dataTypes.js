//Java script notes
/*. Javascript datatypes 
1. primitive data types (primary)
  this is based on data value  these are predefined
2. Non-primitive data types
  this is based on references(address)
  anything which object comes under non-primitive 
*/

/* 7 types of datatypes under primitive 
1. number 
2. string
3. boolean
4. undefined 
5. null 
Added after ES6 or Es2016 version (n.a in automation)
6. bigInt
7. Symbol 
*/ 

/*  3 Non-primitive data type 
1. object 
2. array
3. class
 type of operator
 To understand what type of data store in to variable 
*/ 

console.log("---------------Number type---------------")

let num1=100
console.log(num1);
console.log(typeof num1)

let salary=89.3
console.log("salary is "+salary); // + is used to concatenate
console.log(typeof salary)

let temp=-8
console.log("temp is cold as" , temp); // , is used to concatenate 
console.log(typeof temp) 


let Num1="Jay"
console.log(Num1);
console.log(typeof Num1)

console.log("---------------Boolean type(true or false)---------------")
let isActive = true ;
console.log("all participants are active?: "+isActive);
console.log(typeof isActive) 

let isEmployed = false ;
console.log("all participants are Employed?: "+isEmployed);
console.log(typeof isEmployed) 

console.log("---------------String type---------------")
/* collection od characters is called string 
  1. string is primitive data type 
  2. string is used as a object
  
  ways to declare any string 
  ==============================
  1. single quote 'hello'
  2. double quote  "hello"
  3. Template string anything written within `hello i am back tick`

  Note:
  in java script we don't have char type to store single character 
  everything will be just string
*/

let fname="sushma"
let email='sushmma@mail.com'
let location =`us`

console.log("first name is :", fname);
console.log(typeof fname)
console.log("email is :"+  email);
console.log(typeof email)
console.log("location is ", location);
console.log(typeof location) 

//template string use case
const profile=` my name is sushma i completed my masters and 
looking for a job `; // double quote gives you a error
console.log("this is string template", profile)
console.log(typeof profile)

// Note: in template string reading an external variable we have to use ${} accoring to es6 standard
let age=12;
console.log(`my age is ${age}`);

let current_year=2026;
console.log(`this is year is ${current_year}`); 

// undefined data type
console.log("   ===========undefined type=============      ")
//undefined if variable declared without any declaration then value of varianble and any type of variable will be undefined

let myage;
console.log("age is", myage);
console.log(typeof myage);

// Null datatype
console.log("   ===========NULL type=============      ")
/*
null means data which is not known or sometime we can specify data as data intentionaly defined unknown 
N/a in practically
*/

let useraddress=null;
console.log("user adress is ", useraddress);
console.log(typeof useraddress); // returns object

//====Interview statement======
/* typeof null returns object becoz of a historical bug in javascript original implementation althorugh 
null is a primitive value this behavior was retained for backward compatibility, so it is now considered a legacy 
behvior of the language 
*/

console.log("=======BigInt=======")

let Bignum=6363772278639280339n; // n is used to represent bigInt
console.log(Bignum);
console.log(typeof Bignum);

console.log(Number.MAX_SAFE_INTEGER);
let maxsafeinteger=387873876498837962n;
console.log("value is :"+maxsafeinteger);
console.log(typeof maxsafeinteger);// number--->bigINt

let num3=39n;
console.log("value is :"+num3);
console.log(typeof num3);// returns bigInt


console.log("=======Symbol type =======")
/* 
symbol is a primitive data type used to create unique identifier
it is applicable for object
to declare unique keys into java script object we use symbol type. 
*/
 
/* Notes  for OBJECT
  Any real world entity which has certain state and behavior is called object 
  object is instance of a class and is non-primitive data type
  Example : 
  student (object)
  state : Name, color, height adress, 
  behavior : read(), write(), draw() 

  Mobile(object)
  state: brand, color, weight
  behavior: call(), msg(), search(), 

  consider state AND behavior these are real time entities are called as software object. 

  evrery state in sooftware object is called as data member 

  every behavior in software object is called as member function 

  object has data member , member function. 

  data is stored within data member , member function

  A group of similar objects which shares common behavior is called as class 

  eg mobile brands samsung, apple, tcl , revel are called similar objects shares common behavior like 
  calling, texting, surfing is called as class 

  class is a template were we can store object detail 
     
*/

/* notes for class 
    collection of similar type of object is called as class
    class stores object detail 
    object can be logical and physical  entity but class is always logical entity only
    any real time entity which has state and behavior is called as object 
    object is instance of a class 
    object is non-primitive data type
*/

/*========= ways to declare an object in java script===============

   1. object literal technique (constant representation of object key:value)
   2. class level object (ES6 feature)
   3. constructor function (ES6 feature)
   4. protype based object 

*/

console.log("=========js object literal======")

let user={}; // anything defined within { } is an object , { } ===> js object literal
console.log(user);
console.log(typeof user);//object

// declaration of object literal
let person ={ // person is called as reference variable name 
    id:101 ,// key:value format id is key and 101 is value 
    name1:"sushma" // name1 is key, sushma is value 
}
console.log(person)
console.log(typeof person); // returns object 

//CRUD operations : create/read/delete/update we can perform on object
/* 
read the values of object 
===================
1. dot notation 
----------------------
objectname.keyname 

2. square bracket notation
-----------------------
objectname['key] 

By default in js all keys are string data type

*/

// how to read properties from object 
console.log(person.id);
console.log(person.name1); // . operator is used to read data from object
console.log(person[`id`]);
console.log(person[`name1`]);// square bracket is used to read data from object

// how to add any new property to existing object : objectName.newproerty= value 
person.address = "vij" // adding address to the existing person object see the output
person.phone ; // any property without value we can't add see the output 
console.log(person)  

// modify any property from object
person.address = "hyd";
person.name1 = 'reshma'; 
console.log(person) 

// how to delete any property
// syntax delete objectname.key 
delete person.address ;
console.log(person); 

console.log("-------------symbol-------------")
let profile1=Symbol("QA");
console.log(profile1);
console.log(typeof profile1);

// example 1

let employee={
  employee: 'Sarang',
  empID : 5678
}
console.log(employee);
console.log(typeof employee); 
// applicarion1 hr here i wanted to assign pID=101
employee.pid=101;
// applicarion1 payroll here i wanted to assign pID=201
employee.pid=201; 
console.log(employee); 
// storing unique value we use symbol in this case
let hrAppID=Symbol("pid"); //key1
let payrollAppID=Symbol("pid"); //key2
// assigning these to object
//syntax assign symbol type value to extract as property we use  objectName[variableName]: variable
employee[hrAppID]=101;
employee[payrollAppID]=201;
// using .notation creates one more variable instead of storing available variable
console.log(employee); 
console.log(employee[hrAppID]);
console.log(employee[payrollAppID]); // right way to call a symbol 
console.log(employee.hrAppID) // as it in symbol calling it using . notation it gives undefined    

// example 2
let student1 ={
  fname: "sushma",
  subject: "testing"
}
let student2 ={
  fname: "suresh",
  subject: "testing"
} 
console.log(student1)
console.log(student2) 
let studentID=Symbol("id"); // declaring symbol
student1[studentID]=1; // updates in student1
student2[studentID]=2; // updates in student2
console.log(student1)
console.log(student2) 
