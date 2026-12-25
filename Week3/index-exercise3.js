// Week 3 - Exercise 3: Creating local modules in NodeJS
// This file uses the two local modules studentinfo.js and person.js
// with the require keyword. Run: node index-exercise3.js

const student = require('./studentinfo');
const Person = require('./person');

// because getName is a function we use ()
console.log("Student Name: " + student.getName());
console.log(student.Location());
// because dob is a variable we do not use ()
console.log("Date of Birth: " + student.dob);
console.log("Grade is " + student.Studentgrade(55));
console.log("Grade is " + student.Studentgrade(85));

// using the Person class from person.js
const p1 = new Person("Anil Pariyar", 25, "anil@example.com");
console.log(p1.getPersonInfo());
