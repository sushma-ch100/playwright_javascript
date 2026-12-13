/* after creating folder open terminal and check npm and node versions with commands 
npm -v
node -v 

As it is just a folder to add configuration file 
run  npm init -y in the terminal creates a configuration file 

Check the configuration file and look for “type=Commonjs” for modern java script 

use cd to change directory in terminal
use double quotes to 

Architechture of Running Code
source code ==> parsing ==> AST (abstract syntax tree) ==> interpreter phase ==> Execution by ignition ==> Optimisation Pipeline 

Parsing is reading the code and identify all the tokens this is the lexical analysis known a tokens

Let x=100 ;
let is predefined keyword in programming 
x is identifier 
= is assignment operator 
; is punchuator 

all of these are components of programs helps to execute the program know as tokens 

How javascript code executes in javascript engine
Javascript code 
parsing Code is broken into tokens and check for syntax 
AST( abstract syntax tree) a tree representation of code structure 
Ignition(interpreter) ast is converted t byte code ignition executes the byte code line by line
Execution by  ignition..  ignition runs the bytecode quick start, good for less or non-hot code. 
OPtimising pipeline for hot code (optimizing compiler is involved)
profilling and feedback 
turbofan optimiser turbofan takes the bytecode+feedback optimises and generates highly optimised machine code 
optimised machine code fast machine code is executed directly by the cpu
exeution by turbofan very fast execution for performance- critical (hot) code path 
*/