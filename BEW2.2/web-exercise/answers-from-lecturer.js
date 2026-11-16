//destructuring 2

const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', ratings: 5 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', ratings: 4.5 },
  { title: '1984', author: 'George Orwell', ratings: 4.7 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', ratings: 4 },
  { title: 'Moby-Dick', author: 'Herman Melville', ratings: 3.5 },
];


//q1 answer
const {title, author, characters, publication: {year, publisher}} = book

//q2 

const obj1 = {a : 1, b: 2}

//answer
const obj3 = {...obj1, ...obj2}
const obj4 = {...obj1}

//q3
const data = {
    numbers1: [1,2,3,4,],
    numbers2: [5,6,7,8]
};

//answer
const{numbers1: array1, numbers2: array2} = data
const array3 = [...array1, ...array2]
console.log(array1)
console.log(array2)
console.log(array3)


//destructure 1

//q1 answer
const {id, name, courses, parents:{father, mother}} = student
console.log(id)
console.log(name)
console.log(father)
console.log(mother)

//q2
const arr1 = [1,2,3]
const arr2 = [4,5,6]

//answer

const arr3 = [...arr1, ...arr2]