//spread operator
const nums1 = [1,2,3]
const nums2 = [4,5,6]


const nums3 = [...nums1,...nums2]

console.log(nums3)

const numsWithoutSpread = [[1,2,3], nums2]
console.log(numsWithoutSpread) // [1,2,3], [4,5,6]

// Spread Operator with Objects
const person = {
    name:"John Doe",
    age: 18
}
const student = {
    ...person,
    grade:"Diploma"
}
console.log(student)

//student without spread

const studentWithoutSpread = {
    person,
    grade:"Diploma"
}

console.log(studentWithoutSpread)

//using spread operator in fnction arguements
function sum(a,b,c){
    return a + b + c
}

const listOfNums = [15, 30, 45]
console.log(sum(...listOfNums))//90

//destructuring + spread operator together

const phones = ["iPhone", "Samsung", "Oppo", "Vivo", "Nokia"]
const[first, ...rest] = phones
console.log(first)
console.log(rest)

const phone = {
    brand: "Apple",
    name:"iPhone 18 Pro Max",
    year: 2026
}

const updatedPhone = {
    ...phone,
    name:"iPhone Duo"
}

console.log(updatedPhone)

//combining destructuring and spread in function arguements
const printSoldierInfo = ({name, ...rest}) =>{
    console.log(name)
    console.log(rest)
}
const soldier = {
    id:101,
    name:"Yoo Si Jin",
    age:32,
    rank:"Captain"
}
printSoldierInfo(soldier)