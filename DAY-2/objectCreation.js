// 1. Factory Function

function FactoryFunction(){
    function createRadius(radius, diameter, areaSize){
        return{
            radius,
            diameter,
            area: areaSize,
            draw: function(){
                console.log("Factory Function",this.radius);
                
            }
        }
    }
    var circleone = createRadius(4, 16, 12)
    console.log("1. circle one:",circleone)
    circleone.draw() 

    var circletwo = createRadius(12, 44, 45)
    console.log("2. circle one:",circletwo)
}
FactoryFunction();

console.log("------------------------------------------------------------------")

//2. constructor function

function constructorFunction(){
    function person(nameVaiable, ageVariable, email){
        this.name = nameVaiable;
        this.age = ageVariable;
        this.email = email;
    }

    var John = new person("John",22, "john@gmail.com");
    console.log("object:",John)
}
constructorFunction();

console.log("------------------------------------------------------------------")


//3. object.create()

function objectCreate(){
    var animal = Object.create({});
    animal.name = "Chandrakanth";
    animal.habitat = "Hominivore";
    console.log("Animal:",animal)

}

objectCreate();

