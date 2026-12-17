Javascript Learning:
- Varaibles
var
let
const

- Data Types
1. Primitive types - String, Integer/Number, Boolean, undefined, null
2. Reference types - Object, Array, Function

-Operators
Arithmetic Operators
Comparison Operators
Assignment Operators
Logical Operators
Bitwise Operators

-Conditional Statements
If else condition
Switch case condition

-Loops
For Loop
While Loop
Do While Loop
For-in Loop
For-of Loop

-Object & OOPS
-JavaScript Factory Functions

===================================================================


let firstName  = "Subbiah"
let age = 26
let isYoung = true
let lastName = undefined
let trophy = null


let person = {}
console.log(person)


// Object {}
let persond = {
    firstName: "Subbiah",
    age: 26,
    isYoung: true,
    lastName: undefined,
    gender: "Male",
    Relation: {
        wife: "Muthu Lakshmi",
        brother1: "Vijay",
        brother2: "Venkatesh"
    }
}
persond.age = 27 //To rerite or change the values

console.log(persond)
console.log(persond.firstName) //Dot Notation
console.log(persond.Relation) //Dot Notation
console.log(persond.Relation.wife) //Dot Notation
console.log(persond['firstName']) //Bracket Notation


// Array []
let favColors = ["Blue","Red","Black"]

favColors[5] = "White"
favColors[7] = 1998
favColors[8] = null

console.log(favColors);
console.log(favColors[1]);
console.log(favColors.length);


// function ()
function greatUser(){
    //Set of statements
    let name = "Subbiah";
    let msg = "Hello I am " + name + " I am learning js.";
    console.log(msg);
    
}
greatUser()

function greatUsers(name){
    //Set of statements
    let msg = "Hello I am " + name + " I am learning js.";
    console.log(msg);
    
}
greatUsers("Subbiah")
greatUsers("Subash")

function GreatUsers(firstName, lastName) {
    //Set of statements
    let msg = "Hello I am " + firstName + " "+ lastName + " I am learning js.";
    console.log(msg);
    
}
GreatUsers("Subbiah","A.S")

function add(number1,number2) {
    console.log(number1 + number2);
}
add(20,30)


// Operators
// 1. Assignment Operators
let x = 5
// x++
// x = x+2
// x += 2
x *= 2
console.log(x);

// 2. Arithmetic Operators
let number1 = 5
let number2 = 50

// Increment (++)
// console.log(++number1);
// console.log(number1);

console.log(number1++);
console.log(number1);

// Decrement (--)
console.log(number1--);
console.log(number1);

console.log(number1 + number2);
console.log(number1 - number2);
console.log(number1 * number2);
console.log(number1 / number2);
console.log(number1 % number2);
console.log(number1 ** number2);

// 3. comparison Operator (<, > ---> Compare)
let x = 5
//   Relational Operators
console.log(x<5); 
console.log(x<=5); 
console.log(x>5); 
console.log(x>=5); 
// Equality Operators
console.log(x === 5);
console.log(x !== 5);
console.log(1 === 1);
console.log('Subbiah' < 'Subash'); // String Comparison
console.log('Subbiah' > 'Subash'); // String Comparison
// Strict Equality Operators (Datatype + Value)
console.log(1 === 1);
console.log('1' === 1);
// Lose Equality Operator
console.log(1 == 1);
console.log('1' == '1');
console.log(true == '1');

// Ternary Operator
// 1
let age = 18
let type = age > 18 ? "Adult Ticket": "Child Ticket"
console.log(type);
// 2
// let age = 18
let types = age >= 18 ? "Adult Ticket": "Child Ticket"
console.log(types);
// 3
function isLeapYear(year) {
    return (year % 4 === 0 && year !==0)?"its leap year":"its not leapyear";
}
console.log(isLeapYear(2001))


// //4. Logical Operator
//&& || !=

// // Logical Operator with Non Boolean values
// Falsy
// undefined
// null
// 0
// false
// '' - ""
// NaN
// Truthy --> Anything that is not Falsy is Truthy.

let userColor = "Blue"
let userColor = undefined // Optional
let defaultColor = "Red"
let currentColor = userColor || defaultColor
console.log("Selected Color:" + currentColor);


// Conditional Statement
// If else
let season="autumn"
if (season=="spring"){
    console.log("Enjoy the blooming flowers")
}
if(season=="summer"){
    console.log("have a fun sun")
}
if(season=="autumn"){
    console.log("Admire the colorful leaves")
}


let isRaining = false
let isCloudy = false
if(isRaining || isCloudy){
    console.log("Dont forget to bring the Umbrella");
}
else{
    console.log("Enjoy the Weather");
}


let hour = 13
if (hour >= 0 && hour <= 12){
    console.log("Good Morning");  
} 
else if (hour >= 13 && hour <= 17) {
    console.log("Good Afternoon");
}
else {
    console.log("Good Evening");
}


//let hour = new Date();
let hour = new Date().getHours;
let hrs = hour.getHours();
// console.log(hour);
// console.log(hour.getHours());

if (hour >= 0 && hour <= 12){
    console.log("Good Morning");  
} 
else if (hour >= 13 && hour <= 17) {
    console.log("Good Afternoon");
}
else {
    console.log("Good Evening");
}


// Switch Case
let grade = "S"

switch(grade){
    case "S":
    console.log("Verry Good");
    break

    case "A":
    console.log("Good");
    break

    case "B":
    case "C":
    console.log("Fair");
    break

    case "E":
    console.log("Just Pass");
    break

    case "U":
    console.log("Fail");
    break

    default:
    console.log("Unknown Grade");
        
}


// Loops
// For Loop
for (let i=0; i<=5; i++) {
    console.log("Number", +i);
}

for (let i=0; i<=10; i++) {
    if(i % 2 !== 0){
        console.log("Odd Number", +i);
    }
}

for (let i=10; i>=1; i--) {
    if(i % 2 !== 0){
        console.log("Odd Number", +i);
    }
}

// While Loop
let i=0;
    while (i<=10) {
        if(i % 2 !== 0){
            console.log("Odd Number", +i);
        }
        i++;
    }
	
	
let i=10;
    while (i>=1) {
        if(i % 2 !== 0){
            console.log("Odd Number", +i);
        }
        i--;
    }


// Do While
let i=0
do {
    if(i % 2 !== 0){
        console.log("Odd Number", +i);
    }
    i++;
} while(i<=10)


// For In Loop
// --> Object
const person = {
    name: 'Subbiah',
    age: 26,
    gender: 'Male'
};

for (let key in person){
    console.log(key + ":", person[key]);
    // console.log("key" + ":", key)    --> for practice
}


// --> Array
let colors = ['red','blue','black'];

for (let key in colors){
    console.log(colors[key]);
}


// For Of Loop
let colors = ['red','blue','black'];

for (let color of colors){
    console.log("Colors: " + color);
}


// // Infinite Loop fix  --> Stop the server or close the tab
// for(;;) {
//     console.log("Infinite");
// }


// OOPS -> Object Oriented Programming
// let name = "Subbiah"       ----------------> This is not OOPS, this is a traditional function method.
// let age = 26
// let isYoung = true
// let interest = ['Learning, and explore new things.']
// let Relation = {
//     wife: "Muthu Lakshmi",
//     brother1: "Vijay",
//     brother2: "Venkatesh"
// }

// function greeting (){
//     let msg = "My name is " + name + ". My age is " + age + ".";
//     let msgs = 'My name is ${name}, .My age is ${age}.';
//     console.log(msg);
//     console.log(msgs);
// }
// greeting();

let person = {
    name: "Subbiah",
    age: 26,
    isYoung: true,
    interest: ['Learning, and explore new things.'],
    Relation: {
        wife: "Muthu Lakshmi",
        brother1: "Vijay",
        brother2: "Venkatesh"
    },
    greeting: function(){
        // let msg = "My name is " + name + ". My age is " + age + ".";
		// console.log(msg);
        let msg = `My name is ${this.name}, .My interest is ${this.interest}`;
        console.log(msg);
    }
};
// console.log(person.Relation.wife);
// console.log(person.greeting());
person.greeting()

