// String Methods
// Finding the index of a substring

function indexOf(){
    var str = "Hi there, How are you ?";
    var currIndex = str.indexOf("are");
    console.log(currIndex);
}
indexOf();

console.log("---------------------------");


// Finding the last index of a substring

function lastIndexOf(){
    var str = "Bangalore is a beautiful city, Bangalore is also IT hub of Kanataka";
    var currIndex = str.lastIndexOf("Bangalore");
    console.log(currIndex);
}
lastIndexOf();

console.log("---------------------------");



//  search method

function searchMethod(){
    var str = "My favourite Sport is javelin Throw, But the sport I watch the most is football";
    console.log(str.search("sport"));
    console.log(str.search(/sport/i));
}
searchMethod();

console.log("---------------------------");


// substring method and slice method
function substringAndSliceMethod(){
    var str = "My favourite country is India";
    console.log(str.substring(3, 12));
    console.log(str.slice(24, 30));

}
substringAndSliceMethod();

console.log("---------------------------");


// replace method

function replaceMethod(){
    var str = "Apples are round and apples are juicy";
    var result = str.replace("apples", "oranges");
    console.log(result);

    result = str.replace(/apples/i, "oranges");
    console.log(result);

    
    result = str.replace(/apples/gi, "oranges");
    console.log(result);
}
replaceMethod();

console.log("---------------------------");


