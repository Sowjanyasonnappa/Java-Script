// A closure gives you access to an outer function's scope from an inner function 

function init1(){
    var  name = "VSCode";
    function displayName(){
        console.log("Name of editer is:", name)
    }
    displayName();
}

init1();


