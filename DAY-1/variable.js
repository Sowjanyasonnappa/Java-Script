//copiedByValue

var a = 10;
var b = a;

console.log("A:", a)
console.log("B:", b)
 a = 20;
console.log("A:", a)
console.log("B:", b)


console.log("------------------");


//coiedByRefrence


var a = ["apple", "banana", "grapes"];
var b = a;

console.log("A:", a)
console.log("B:", b)

console.log("------------------");

a.push("mango");

console.log("A:", a)
console.log("B:", b)

console.log("------------------");

a = ["strawberry"]; //re-assign


console.log("A:", a)
console.log("B:", b)

console.log("------------------");



var personA = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    phoneNumber: 1234567890
};
var personB = personA;

console.log("A:", personA)
console.log("B:", personB)

console.log("------------------");

personB["address"] = "banglore";
console.log("A:", personA)
console.log("B:", personB)

console.log("------------------");

personB = {name: "ram"}; //re-declare
console.log("A:", personA)
console.log("B:", personB)

console.log("------------------");

personB["age"] = 20;
console.log("A:", personA)
console.log("B:", personB)

console.log("------------------");