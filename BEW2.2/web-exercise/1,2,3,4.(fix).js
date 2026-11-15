//==================================================//
// Exercise 1: Array Methods + Arrow Functions
//==================================================//

/* 1. .map() — return a new array where every number is squared.
   Input:  [1, 2, 3, 4, 5]
   Output: [1, 4, 9, 16, 25] */

const numbers = [1, 2, 3, 4, 5];

const listSquared = numbers.map((num) => num * num);

console.log(listSquared); // [1, 4, 9, 16, 25]

/* 2. .filter() — return a new array with only numbers greater than 2.
   Input:  [1, 2, 3, 4, 5]
   Output: [3, 4, 5] */

const numbersFiltered = [1, 2, 3, 4, 5];

const listGreaterThanTwo = numbersFiltered.filter((num) => num > 2);

console.log(listGreaterThanTwo); // [3, 4, 5]

/* 3. .forEach() — console log each number from the original numbers array.
   Output: 1 2 3 4 5 (one per line) */

numbers.forEach((number) => {
  console.log(number);
});

/* 4. .find() — find the first number divisible by 3.
   Input:  [1, 2, 3, 4, 5, 6]
   Output: 3 */

const numbersFindFunction = [1, 2, 3, 4, 5, 6];

const result = numbersFindFunction.find((number) => number % 3 === 0);

console.log(result); // 3

/* 5. Chaining — squares of the numbers greater than 2.
   Input:  [1, 2, 3, 4, 5]
   Output: [9, 16, 25] */

const numbersChain = [1, 2, 3, 4, 5];

const results = numbersChain
  .filter((num) => num > 2)
  .map((num) => num ** 2);

console.log(results); // [9, 16, 25]

//==================================================//
// Exercise 2: Books
//==================================================//

const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', ratings: 5 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', ratings: 4.5 },
  { title: '1984', author: 'George Orwell', ratings: 4.7 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', ratings: 4 },
  { title: 'Moby-Dick', author: 'Herman Melville', ratings: 3.5 },
];

/* 1. .filter() — books with ratings greater than 4. */

const highRatedBooks = books.filter((book) => book.ratings > 4);

console.log(highRatedBooks);

/* 2. .map() — array of all book titles.
   Output: ["The Great Gatsby", "To Kill a Mockingbird", "1984", "The Catcher in the Rye", "Moby-Dick"] */

const bookTitles = books.map((book) => book.title);

console.log(bookTitles);

/* 3. .find() — the full book object with the title '1984'.
   Output: { title: '1984', author: 'George Orwell', ratings: 4.7 } */

const book1984 = books.find((book) => book.title === '1984');

console.log(book1984);

/* 4. .sort() — new array sorted by ratings, descending. */

const sortedBooks = [...books].sort((a, b) => b.ratings - a.ratings);

console.log(sortedBooks);

/* 5. Chaining — title of the highest-rated book.
   Output: The Great Gatsby */

const topBookTitle = [...books]
  .sort((a, b) => b.ratings - a.ratings)
  .map((book) => book.title)[0];

console.log(topBookTitle); // The Great Gatsby

//==================================================//
// Exercise 3: Destructuring + Spread (student)
//==================================================//

const student = {
  id: '101',
  name: 'John Doe',
  courses: ['Math', 'English', 'Science'],
  parents: {
    father: 'Mr. Doe',
    mother: 'Mrs. Doe'
  }
};

/* 1. Destructuring — create id, name, courses from student,
   and father, mother from student.parents. */

const { id, name, courses } = student;
const { father, mother } = student.parents;

console.log(id);     // 101
console.log(name);   // John Doe
console.log(father); // Mr. Doe

/* 2. Spread — arr3 combines arr1 and arr2; arr4 is a copy of arr1. */

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const arr3 = [...arr1, ...arr2];
const arr4 = [...arr1];

console.log(arr3); // [1, 2, 3, 4, 5, 6]
console.log(arr4); // [1, 2, 3]

/* 3. Destructuring + spread — split [1..9] into
   firstHalf (first five) and secondHalf (last four). */

const numbersToSplit = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const [a, b, c, d, e, ...secondHalf] = numbersToSplit;
const firstHalf = [a, b, c, d, e];

console.log(firstHalf);  // [1, 2, 3, 4, 5]
console.log(secondHalf); // [6, 7, 8, 9]

/* 4. Spread with functions — call sum with [1, 2, 3] using spread.
   Output: 6 */

const numbersSpreadWithFunction = [1, 2, 3];

const sum = (a, b, c) => a + b + c;

const resultOfSpreadWithFunction = sum(...numbersSpreadWithFunction);

console.log(resultOfSpreadWithFunction); // 6

//==================================================//
// Exercise 4: Destructuring + Spread (book)
//==================================================//

const book = {
  title: 'The Hobbit',
  author: 'J.R.R. Tolkien',
  characters: ['Bilbo', 'Gandalf', 'Thorin', 'Smaug'],
  publication: {
    year: 1937,
    publisher: 'George Allen & Unwin'
  }
};

/* 1. Destructuring — title, author, characters from book,
   and year, publisher from book.publication. */

const { title, author, characters, publication: { year, publisher } } = book;

console.log(title);     // The Hobbit
console.log(author);    // J.R.R. Tolkien
console.log(year);      // 1937
console.log(publisher); // George Allen & Unwin

/* 2. Spread — obj3 combines obj1 and obj2; obj4 is a copy of obj1. */

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const obj3 = { ...obj1, ...obj2 };
const obj4 = { ...obj1 };

console.log(obj3); // { a: 1, b: 2, c: 3, d: 4 }
console.log(obj4); // { a: 1, b: 2 }

/* 3. Destructuring + spread — array1 and array2 from data,
   array3 combines both. */

const data = {
  numbers1: [1, 2, 3, 4],
  numbers2: [5, 6, 7, 8]
};

const { numbers1: array1, numbers2: array2 } = data;
const array3 = [...array1, ...array2];

console.log(array1); // [1, 2, 3, 4]
console.log(array2); // [5, 6, 7, 8]
console.log(array3); // [1, 2, 3, 4, 5, 6, 7, 8]