//Arrow function syntax
//arrow function never declares with a let, it will always declare with a const
const multiply = (a, b) => a * b 

//Traditional function suntax
function traditionalMultiply(a, b){
    return a * b
}

//arrow function example (a slightly harder one)
//Display all items from an arguement
const displayAll = (arr) =>{
    for (item of arr){
        console.log(item)
    }
}

const phones = ["iPhone", "Samsung", "Oppo"]
displayAll(phones)

//----

const convertCMtoM = (cm) => {
    const m = cm /100
    return m //nothing will happen after the return, the function will end when you return the statement, meaning there will be no console.log
}

const lengthOfCarInCm = 300
convertCMtoM(lengthOfCarInCm)

console.log(convertCMtoM(lengthOfCarInCm))

//OR

const lengthOfCarInM = convertCMtoM(lengthOfCarInCm)
const lengthOfLongCarInM = convertCMtoM(500)
console.log(lengthOfLongCarInM)

//Write an arrow function that converts kgs to lbs, then returns the results.

const convertKgsToLbs = (kgs) => {
    const lbs = kgs * 2.2
    return lbs
}

const myBodyWeight = 49
convertKgsToLbs(myBodyWeight)

console.log(convertKgsToLbs(myBodyWeight))