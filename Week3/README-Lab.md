# Week 3 - JavaScript and NodeJS Modules (added notes)

Student: Anil Pariyar. Module: CN5006.

## What the lab asked
- Exercise 1: write a function `EmployeeInfo(name, salary)` and call it with different values.
- Exercise 2: add an arrow function `EmpSkills(skills, Name, LabGrp)`.
- Exercise 3: create local modules `StudentInfo.js` and `Person.js` and use them in index.js with `require`.
- Exercise 4: use the NodeJS core module `os` to show laptop information in the terminal.
- Portfolio task: `PortfolioTask.js` shows my full name, student ID, lab group, the current date and time, and a verification number.

## Files in this folder
- `index.js` - Exercises 1 and 2 (already in the repo).
- `studentinfo.js` - local module with getName, Location, dob and Studentgrade (already in the repo).
- `person.js` - Person class module (already in the repo).
- `portfoliotask.js` - the portfolio task (already in the repo).
- `Employeeinfo.js` - ADDED: Exercise 1 as its own file, as the portfolio list asks for it.
- `Exercise4.js` - ADDED: Exercise 4, the `os` core module program.
- `index-exercise3.js` - ADDED: a small file that uses studentinfo.js and person.js with require, to show Exercise 3 working.

## How to run
```
node index.js
node Employeeinfo.js
node index-exercise3.js
node Exercise4.js
node portfoliotask.js
```

## Screenshots still needed (Anil must capture these himself)
- Terminal output of `node index.js`.
- Terminal output of `node Exercise4.js` showing the laptop information.
- Terminal output of `node portfoliotask.js` showing name, student ID and date/time.
- The lab also asks for the code screenshots with name and student ID visible.
