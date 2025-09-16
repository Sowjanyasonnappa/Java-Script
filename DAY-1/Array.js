

function printElements(arr) {
    console.log("Array elements:",arr.length, "Array:", arr)
}



// Adding and removing elements from the end of an array
function addElementsFromEnd(){
    var students = ["John", "Jane", "Jim"];
    printElements(students);
    students.push("Jake");
    printElements(students);
    students.pop();
    printElements(students);
}
addElementsFromEnd();

console.log("---------------------------");




// Adding and removing elements from the start of an array

function addElementsFromStart(){
    var fruits = ["Apple", "Banana"];
    printElements(fruits);
    fruits.unshift("Mango");
    printElements(fruits);
    fruits.shift();
    printElements(fruits);
}
addElementsFromStart();

console.log("---------------------------");




// Deleting elements using delete operator
function deleteMethod(){
    var students =["ram", "shyam", "mohan", "sita"];
    printElements(students);

    delete students[2]; 
    printElements(students);

    delete students[0];
    printElements(students);

}
deleteMethod();

console.log("---------------------------");




// Joining array elements into a string

function arraysJoin(){
    var students =["ram", "shyam", "mohan", "sita"];
    printElements(students);

    console.log("Joined String:", students.join("*"));
}
arraysJoin();

console.log("---------------------------");



// Merging arrays using concat method

function mergeArrays(){
    var arr1 = [1, 2, 3];
    var arr2 = [4, 5, 6];

    console.log("Two Arrays:", arr1.concat(arr2));

    var arr3 = [7, 8, 9];
    console.log("Three Arrays:", arr1.concat(arr2, arr3));

}
mergeArrays();

console.log("---------------------------");


// Splicing an array using splice method

function splicemethod(){
    // remove elements from an array , if necessary, insert new elements in their place, and return the removed elements
    // 1. -> start - the zero based location in the array from which to start removing elements.
    // 2. -> deleteCount - the number of elements to remove. 
    // 3. ->  Element to be added

    // case 01 - removing elements

    var cities = ["New York", "USA", "London", "India", "Germany"];

    var removedCities = cities.splice(1, 2);
    printElements(cities);
    console.log("Removed Cities:", removedCities);

    // case 02 - adding elements
    var cities = ["New York", "USA", "London", "India", "Germany"];
    cities.splice(5,0, "France", "Italy")
    printElements(cities);

    // case 03 - removing and adding elements
    var cities = ["New York", "USA", "London", "India", "Germany"];
    cities.splice(1,2, "France", "Italy")
    printElements(cities);


}
splicemethod();

console.log("---------------------------");




// Slicing an array using slice method

function slicemethod(){
    //return a copy of section of an array

    var cities = ["New York", "USA", "London", "India", "Germany"];

    console.log("Sliced Array:", cities.slice(0,3));
    //after slicing original array will remain same
    console.log(cities)

    console.log("Sliced Array:", cities.slice(-3, -1));

}
slicemethod();

console.log("---------------------------");

// Iterating over an array using for loop

function forOfLoop(){
    var cities = ["bangalore","hyderabad","chennai","kerala","delhi"];
    for(var city of cities){
        console.log("each element for of loop",city);
    }
}
forOfLoop();

console.log("---------------------------");

// Iterating over an array using forEach method

function forEachLoop(){
    var cities = ["bangalore","hyderabad","chennai","kerala","delhi"];
    cities.forEach(function(city, index){
        console.log("Element at ", index, city);
    })
}
forEachLoop();

console.log("---------------------------");



