//1. .map() method and Arrow Functions

/*You are given an array of numbers. Use the .map() method and arrow function syntax to return a new array where every number is squared.



Expected Input

const numbers = [1, 2, 3, 4, 5];
Expected Output

[1, 4, 9, 16, 25]*/

const numbers = [1, 2, 3, 4, 5];



const listSquared = list.map(function(num){

  return num * num

})

console.log(listSquared)

/*2..filter() method and Arrow Functions


Given the same array of numbers, use the .filter() method and arrow function syntax to return a new array that only contains numbers greater than 2.



Expected Input

const numbers = [1, 2, 3, 4, 5];
Expected Output

[3, 4, 5]*/

const numbersFiltered = [1, 2, 3, 4, 5]; const listGreaterThanTwo = list.filter(num => num > 2)

/*3. .forEach() method and Arrow Functions


Use the .forEach() method and arrow function syntax to console log each number from the original numbers array.

Expected Input

const numbers = [1, 2, 3, 4, 5];
Expected Output

1

2

3

4

5

*/

numbers.forEach(number => {

  console.log(number);

});

/*4. .find() method and Arrow Functions


Use the .find() method and arrow function syntax to find the first number in the array that is divisible by 3.



Expected Input

const numbers = [1, 2, 3, 4, 5, 6];
Expected Output

3*/

const numbersFindFunction = [1, 2, 3, 4, 5, 6];



const result = numbers.find(number => number % 3 === 0);



console.log(result);

/*5. Chaining Methods


Use a combination of .filter() and .map() to return a new array that contains the squares of the numbers greater than 2.



Expected Input

const numbers = [1, 2, 3, 4, 5];
Expected Output

[9, 16, 25]*/

const numbersChain = [1, 2, 3, 4, 5];



const results = numbers

 .filter(num => num > 2)

 .map(num => num ** 2);



console.log(result);


//==================================//

//We have a list of books, with each book having a title, author, and ratings (a number between 1 to 5).

const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', ratings: 5 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', ratings: 4.5 },
  { title: '1984', author: 'George Orwell', ratings: 4.7 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', ratings: 4 },
  { title: 'Moby-Dick', author: 'Herman Melville', ratings: 3.5 },
];

/*

1. .filter() and Arrow Functions


Using the .filter() method and arrow functions, return an array of books with a ratings value of greater than 4.*/

const highRatedBooks = books.filter(book => book.ratings > 4);

/*2. .map() method and Arrow Functions


Using the .map() method and arrow functions, create a new array that contains the titles of all the books.



Expected output:

[ "The Great Gatsby", "To Kill a Mockingbird", "1984", "The Catcher in the Rye", "Moby-Dick" ]*/

const bookTitles = books.map(book => book.title);

/*3. .find() method and Arrow Functions


Using the .find() method and arrow functions, find the book that has the title '1984' and return the full book object.



Expected output:

{ title: '1984', author: 'George Orwell', ratings: 4.7 }*/

const book1984 = books.find(book => book.title === '1984');

/* 4. .sort() method and Arrow Functions


Using the .sort() method and arrow functions, return a new array that sorts the books by their ratings in descending order.*/

const sortedBooks = [...books].sort((a, b) => b.ratings - a.ratings);

/*5. Chaining Methods


Using a combination of array methods, find the title of the book with the highest ratings.



Expected output:

The Great Gatsby*/

const topBookTitle = [...books]

 .sort((a, b) => b.ratings - a.ratings)

 .map(book => book.title)[0];

//=======================================================================//

/*1.Destructuring Assignment


Here is an object representing a student:*/

const student = {
    id: '101',
    name: 'John Doe',
    courses: ['Math', 'English', 'Science'],
    parents: {
        father: 'Mr. Doe',
        mother: 'Mrs. Doe'
    }
};

/*Your task is to:

Use destructuring assignment to create variables id, name, and courses from the student object.
Use destructuring to create variables father and mother from the parents object inside student.


Expected output:

console.log(id); // 101

console.log(name); // John Doe 

console.log(father); // Mr. Doe*/

const { id, name, courses } = student;

const { father, mother } = student.parents;



console.log(id);   // 101

console.log(name);  // John Doe

console.log(father); // Mr. Doe

/*
2. Spread Operator


Here are two arrays:



const arr1 = [1, 2, 3]; 

const arr2 = [4, 5, 6];



Your task is to:

Use the spread operator to create a new array arr3 that includes all elements from arr1 and arr2.
Create a new array arr4 that is a copy of arr1 using the spread operator.
*/

const arr3 = [...arr1, ...arr2];

const arr4 = [...arr1];

/*3. Destructuring and Spread Together


Here is an array of numbers:

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
Your task is to:

Use destructuring assignment and the spread operator to create two new arrays: firstHalf and secondHalf where firstHalf includes the first five numbers and secondHalf includes the last four numbers.*/

const [a, b, c, d, e, ...secondHalf] = numbers;

const firstHalf = [a, b, c, d, e];

/*4. Spread Operator with Functions


Here is a function that takes three numbers and returns their sum:*/

const numbersSpreadWithFunction = [ 1, 2, 3 ];

function sum(a, b, c) {
    return a + b + c;
}

//Your task is to:

//Call the sum function with the array [1, 2, 3] as arguments using the spread operator.

const resultOfSpreadWithFunction = sum(...numbers);



console.log(result); // 6

//===============================================


/*1. Destructuring Assignment


Here is an object representing a book:*/

const book = {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    characters: ['Bilbo', 'Gandalf', 'Thorin', 'Smaug'],
    publication: {
        year: 1937,
        publisher: 'George Allen & Unwin'
    }
};

/*Your task is to:

Use destructuring assignment to create variables title, author, and characters from the book object.

Use destructuring to create variables year and publisher from the publication object inside book.*/

const { title, author, characters, publication: { year, publisher } } = book;



console.log(title);   // 'The Hobbit'

console.log(author);  // 'J.R.R. Tolkien'

console.log(year);   // 1937

console.log(publisher); // 'George Allen & Unwin'

/*2. Spread Operator


Here are two objects:



const obj1 = { a: 1, b: 2 };

const obj2 = { c: 3, d: 4 };



Your task is to:

Use the spread operator to create a new object obj3 that includes all properties from obj1 and obj2.
Create a new object obj4 that is a copy of obj1 using the spread operator.
Submit your code*/

const obj3 = { ...obj1, ...obj2 };

const obj4 = { ...obj1 };

/*3. Destructuring and Spread Together


Here is an object with nested arrays:*/

const data = {
    numbers1: [1, 2, 3, 4],
    numbers2: [5, 6, 7, 8]
};

/*Your task is to:

Use destructuring assignment to create two new arrays: array1 and array2 from data.
Use the spread operator to create a new array array3 which is a combination of array1 and array2.


Expected output:*/

console.log( array1); // [1,2,3,4]

console.log( array2); // [5,6,7,8]

console.log( array3); // [1,2,3,4,5,6,7,8]   

const { numbers1: array1, numbers2: array2 } = data;

const array3 = [...array1, ...array2];