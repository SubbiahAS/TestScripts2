// //JS Array Methods:
// forEach() Method:
//1
const fruits = ['apple', 'orange','banana']
// array.prototype.forEach
fruits.forEach((fruit) => {
console.log(fruit);

})

//2
const fruits = ['apple', 'orange','banana']

fruits.forEach((fruit) => {
console.log(fruit.toUpperCase());

})


// Array map() Method:
//1
const fruits = ['apple', 'orange','banana']
// array.prototype.map
fruits.map((fruit) => {
console.log('Fruit', fruit.toUpperCase());

})

//2
const fruits = ['apple', 'orange','banana']
// array.prototype.map
const modifiedFruit = fruits.map((fruit) => {
console.log('Fruit', fruit.toUpperCase());
return fruit.toUpperCase()
})
console.log(modifiedFruit);

//3
const number = [1, 2, 3, 4]
number.map((num) => {
console.log(num);
})

//4
const number = [1, 2, 3, 4]
number.map((num) => {
    console.log(num*2);
    })

//5
const number = [1, 2, 3, 4]
number.map((num) => num * 2)
console.log(number);

//6
const number = [1, 2, 3, 4]
const doubleNo = number.map((num) => num * 2)
console.log(number,doubleNo);

//7
const numbers = [65, 44, 12, 4];
const newArr = numbers.map(myFunction);
function myFunction(num) {
  return num * 2;
}
console.log(newArr);

//8
const persons = [
    {firstname : "Malcom", lastname: "Reynolds"},
    {firstname : "Kaylee", lastname: "Frye"},
    {firstname : "Jayne", lastname: "Cobb"}
  ];

const fnln = persons.map(getFullName)

  function getFullName(item) {
    return [item.firstname,item.lastname].join(" ");
  }
  console.log(fnln);


// Array at() Method:
const fruits = ['apple', 'orange','banana']
// array.prototype.at
console.log(fruits.at(2));
console.log(fruits.at(1));


// filter() Method
//1
const personNames = ['Subash','Subbiah','Muthu','Lakshmi','Abi'];

const list = personNames.filter((name) => name.length>4)
console.log(list);

//2
const users = [{
    name: 'Subash',
    active: true,
},
{
    name: 'Subbiah',
    active: true,
},
{
    name: 'Lakshmi',
    active: false,
},
]

const activeUsers = users.filter((user) => user.active === true)
console.log(activeUsers);

//3
const users = [{
    name: 'Subash',
    active: true,
},
{
    name: 'Subbiah',
    active: true,
},
{
    name: 'Lakshmi',
    active: false,
},
]

const activeUsers = users.filter((user) => user.active === true)
console.log(activeUsers[1].name);

//4
const users = [{
    name: 'Subash',
    status: 'active',
},
{
    name: 'Subbiah',
    status: 'active',
},
{
    name: 'Lakshmi',
    status: 'inactive',
},
]

const activeUsers = users.filter((user) => user.name == 'Subbiah')
console.log(activeUsers);

//5
const ages = [32, 33, 16, 40];

const yOld = ages.filter(checkAdult)
function checkAdult(age) {
  return age >= 18;
}
console.log(yOld);


// filter () method
//1

const number = [5, 10, 12, 15, 20, 23]

const result = number.find(num => {
    return num > 10
})
console.log(result);

//2
const number = [5, 10, 12, 15, 20, 23]

const result = number.find((num, index, arr) => {
    console.log(index, arr);
    return num > 10
})
console.log(result);


// sort () method
//1
const fruits = ['cherry','apple', 'orange','banana']

const result = fruits.sort()
console.log(result);

//2 --> For Ascending order
const number = [15, 20, 23, 45, 41, 5, 10, 12, 4, 3]

const result = number.sort((a,b) => a-b)
console.log(result);

//3 --> For Descending order
const number = [15, 20, 23, 45, 41, 5, 10, 12, 4, 3]

const result = number.sort((a,b) => b-a)
console.log(result);


// reduce () method

const spentAmt = [50, 100, 30, 70, 500, 250]

// const TotalAmt = spentAmt.reduce((prevVal, currentVal) => {
//     console.log(prevVal, currentVal);
//     return prevVal + currentVal
// }, 0)
// console.log(TotalAmt);

const TotalAmt = spentAmt.reduce((prevVal, currentVal) => {
    console.log(prevVal, currentVal);
    return prevVal + currentVal
})
console.log(TotalAmt);
