//objects in js
//nested objects

var carObject = {
    name : "BMW",
    model : "X5",
    weight : "2000 KG",
    color : "Black",
    start : function() {
        console.log("Car Started")
    },
    stop : function() {
        console.log("Car Stopped")
    },
    drive : function() {
        console.log("Car is been driven")
    },
}

function objExample(){
    console.log("Car object:", carObject.name);
    console.log("object property:", carObject["model"]); 
    carObject.start();
    carObject.drive();
    carObject.stop();

}
objExample();

console.log("------------------")




function Question(){
    var music ={
        rock : "guiter",
        classical : "violin",
    };
    var classical = "rock";
    console.log(music.classical);
    console.log(music[classical]);
}
Question();

console.log("------------------------------")



//for in loop

function forInLoop(){
    for(eachKey in carObject){
        if(typeof carObject[eachKey] == "function"){
            carObject[eachKey]();
        }else{
            console.log("each key:", eachKey, "each value:", carObject[eachKey])
        }
    }
}
forInLoop();

console.log("------------------------------");


