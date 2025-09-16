//normal function declaration - without parameters

function sayHello(){
    console.log("Hello, World!");
}

sayHello();

console.log("------------------");

//normal function - with parameters

function add(b,a){
    var sum = a + b;
    console.log("Sum is:", sum);
    return sum;
}
add(10,20);

console.log("------------------");

function sub(a,b){
    var subtraction = a - b;
    console.log("sub is:", subtraction)
    return subtraction;
}
sub(20,10);

console.log("------------------");


//function expression

var subtraction = function(a,b){
    var sub = a - b;
    console.log("Subtraction is:", sub);
}
subtraction(30,10);

console.log("------------------");


function operation(a,b,operationFn){
    var result = operationFn(a,b);
    console.log("Result is:", result);
    
}
operation(70,10,add);
operation(70,10,sub);