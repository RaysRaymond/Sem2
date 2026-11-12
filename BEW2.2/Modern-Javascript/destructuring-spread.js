//Object destructuring
const student = {
    name:"John Doe",
    age:18,
    grade:"Diploma",
    parents:{
        father:"Mark Doe",
        mother:"Jane Doe",
    }
}
//the beginner method:
const name = student.name

//the professional way: (destructuring)
const {age, grade} = student
const {parents:{father, mother}} = student //with this u can instantly console log father and mother
const {parents} = student

console.log(name)
console.log(age)
console.log(grade)
console.log(father)
console.log(mother)
console.log(parents)

//Destructuring arrays
const colors = ['red', 'green', 'blue']
const[firstColor, secondColor, thirdColor] = colors
console.log(firstColor)
console.log(secondColor)
console.log(thirdColor)

//Destructuring function parameters
function greetPerson({name,age}){
    console.log(`Hello, ${name}. You are ${age} years old`)
}
const person = {
    name:"Jackie Chan",
    age: 67
}

greetPerson(person)

//reversed exercise {write me the above function name it greet person without destructuring. Do it the way without destructuring, the call of the function has to be the same, only passing person as the entire object variable in.}

//end product looks like this: greetPersonWithoutDestructuring(person)

const greetPersonWithoutDestructuring = (person) => {
    console.log(`Hello, ${person.name}. You are ${person.age} years old.`)
}

greetPersonWithoutDestructuring(person)

// Default values with destructuring
const car = {
    brand: "toyota",
    model: "Camry",
    color: "blue" //you can try commenting this line
}

//default value of color is black
const {brand, model, color = "black"} = car
console.log(color)

//you can do the same thing with array.

const shoes = ["Air Jordan", "Yeezy", "White Shoe"] 

//you have a third shoe here in this array but if you dont have an actual third shoe it will be speedcat

const [firstShoe, secondShoe, thirdShoe = "Speedcat"] = shoes

console.log(thirdShoe)