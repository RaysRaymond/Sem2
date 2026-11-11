const trueStatement = true

if(trueStatement) {
    console.log ("This statement is true")
}else{
    console.log("This statement is false")
}

//-----//
//using comparison operators 
const marks = 70
const failGrade = 59

if(marks <= failGrade) {
    console.log("JENG JEMG JEMG, you failed")
}else{
    console.log("you passed")
}

//write me the if else, but the code blocks for if and else have to be flipped

if(marks > failGrade){
    console.log("you passed!")
}else{
    console.log("jeng jeng jeng you failed")
}

const standardPay = 8
const minimumHours = 40
const otHours = 20

//Calculate for me the amount of OT pay, if you have OT for more than
//15 hours, the rate is 2x the standard rate, otherwise you get 1.5x
//the standard rate

let otPay = 0;

// Calculate the amount of OT pay
if (otHours >= 15) {
    otPay = otHours * (standardPay * 2);
} else {
    otPay = otHours * (standardPay * 1.5);
}

console.log(otPay); // Output will be 320 for 20 hours

