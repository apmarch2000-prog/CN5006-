// Week 1 - Example 2 from the lab sheet
// Program to check if a number is positive, negative or zero.
// It uses prompt-sync to take input from the user in the terminal.
// Run: npm install prompt-sync   then   node checknumber.js
const prompt = require('prompt-sync')();

console.log("starting");
const name = prompt('Enter your name: ');
console.log(`Hello, ${name}`);

// input from the user
const number = parseInt(prompt("Enter a number: "));

// check if number is greater than 0
if (number > 0) {
    console.log("The number is positive");
}
// check if number is 0
else if (number == 0) {
    console.log("The number is zero");
}
// if number is less than 0
else {
    console.log("The number is negative");
}
