function greet(callback){
    console.log("Hello!")
    callback(); //Here we are calling back the function passed as an argument
}
//it doesnt matter what u name ur function u can invoke it by using your square brackets

//Notice how Hello will be outputted first, followed by what we passed in as an arguement below
//Think of it essentially as calling an arguement passed in as a function, that is a callback.

greet (function sayName(){
    console.log("John Doe")
})
//Outputs:
// Hello!
// John Doe

//defining the technique used before: 

function outsideCalledFunction(passAFunctionHere){
    console.log("This is a normal console.log from the antive function itself")
    passAFunctionHere() //here we call the function that is passed in
}

function insideFunction1(){
    console.log("This is from the first insideFunction")
}

function insideFunction2(){
    console.log("This is from the second insideFunction")
}

outsideCalledFunction(insideFunction1)
outsideCalledFunction(insideFunction2)