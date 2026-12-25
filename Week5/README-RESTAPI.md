# Week 5 - REST API with Express and MongoDB (added notes)

Student: Anil Pariyar. Module: CN5006.
Note: this folder also holds the React Hooks files (Counter.jsx,
EmojeeCounter.jsx, WeatherMoodWidget.jsx). That Hooks work is Week 8
work - it is also copied into the Week8 folder with its own README.

## What the lab asked
Build an Express application and create REST API routes:
- Exercise 1: a basic Express app that sends a hello message.
- Exercise 2: more routes, and a route with URL parameters
  (`/users/:userId/books/:bookId`, read with `req.params`).
- Exercise 3: read a JSON file (`Students.json`) with the `fs` module and
  return it as JSON. Search one student by id (`/GetStudent/:id`).
- Exercise 3 (POST): an HTML form (`StudentInfo.html`) that posts to
  `/submit-data`.
- MongoDB part: reuse the Week 4 Mongoose functions from `Week4Lab.js`
  and open them through REST routes. A form (`PersonForm.html`) posts to
  `/insertOne`, and `/persons` returns all records.

Portfolio activity: add more endpoints using the Week 4 functions -
`insertMany()`, `findFemalesOver30()`, `countDocuments()`,
`updateManyPersons()` and `deleteManyPersons()`.

## Files added for this lab
- `index.js` - the full Week 5 Express app (the lab calls it Week5index.js).
- `Week4Lab.js` - the Week 4 Mongoose functions, exported for reuse.
- `Students.json` - the student data file for Exercise 3.
- `StudentInfo.html` - the student form.
- `PersonForm.html` - the employee form used by `/Showform`.

## API routes in index.js
- GET `/` - hello message
- GET `/about`
- GET `/users/:userId/books/:bookId` - shows req.params
- GET `/GetStudents` - all students from Students.json
- GET `/GetStudent/:id` - one student, or 404 Student Not Found
- GET `/studentinfo` and POST `/submit-data` - the student form
- GET `/Showform` and POST `/insertOne` - insert one employee
- GET `/persons` - all employee records
- POST `/insertMany` - portfolio endpoint
- GET `/females-over-30` - portfolio endpoint
- GET `/count` - portfolio endpoint
- PUT `/updateMany` - portfolio endpoint
- DELETE `/deleteMany` - portfolio endpoint

## How to run
```
npm install express mongoose
node index.js
```
Put your own MongoDB Atlas connection string in the MONGO_URI line of
index.js first. Then open http://localhost:5000 in the browser.

## Reflection (about 170 words)
In this lab I learned how Express.js is used to make a REST API. A route
is a URL plus an HTTP method, like GET or POST. When a browser opens the
URL, Express runs the matching function and sends back a response, often
with res.json(). I also learned about req.params, which reads values from
the URL, and req.body, which reads data sent from a form. The routes were
connected to MongoDB by calling the Mongoose functions I wrote in Week 4,
which are kept in Week4Lab.js and exported with module.exports. For
example, to make the findFemalesOver30 API I added a GET route
/females-over-30 in index.js, and inside the route I called
findFemalesOver30() from Week4Lab.js and returned the result with
res.json(). One challenge was that the server must be connected to
MongoDB, otherwise the database routes fail. I fixed this by checking the
connection message in the terminal first. Another problem was a wrong
file name for Students.json, which gave a 500 error until I corrected the
name. This lab showed me how the front end, the server and the database
work together.

## Screenshots still needed (Anil must capture these himself)
- Browser showing http://localhost:5000 and the hello message.
- Browser showing /about and /users/33/books/123.
- Browser showing /GetStudents and /GetStudent/1, /GetStudent/2 and /GetStudent/4.
- The student form at /studentinfo and the JSON result after submit.
- The employee form at /Showform and the result of /insertOne.
- Browser showing /persons and each portfolio endpoint running.
- MongoDB Compass or Atlas showing the records after insert/update/delete.
