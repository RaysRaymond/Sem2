//arrow function in callbacks
//what are callbacks?
//example of callbacks
//-->definition: Callbacks are like .map(), .filter()

//.filter, .map, .reduce are some examples of callback functions.
// they are technically array methods to do specific actions, for example >
// (.filter roles, names, grades, alphabetical, is a string, is a false or true)
// .filter is to find only the element that fits the specified criteria
// .map essentially behaves like a for...of loop but simpler. It will also create a new array.
// .reduce used to calculate total/accumalation of values

const list = [2, 4, 6, 8]

const list2 = list.filter(num => num > 5)
console.log(list2) //[6, 8]

const numbers = [1, 2, 3, 4, 5];
const listGreaterThanTwo = list.filter(num => num > 2) 

//this is the callback 
const listMultiplied = list.map(num => num * 2) //you are putting a function inside when u are using the method
console.log(listMultiplied) //in this line (18>20) you used the callback function above and multiply them by 2 inside the array using this method.

//example without arrow function in callback
const listSquared = list.map(function(num){
    return num * num
})
console.log(listSquared)

const sum = list.reduce((total, num) => total + num, 0)
console.log(`The results of .reduce is ${sum}`)

//>>ask>I want a product of the array using .reduce method, in arrow function format

const product = list.reduce((prod, num) => prod * num, 1)
console.log(`The total of the product in this array method is ${product}`)


//--
const result = numbers

 .filter(num => num > 2)

 .map(num => num ** 2);

console.log(result); 

