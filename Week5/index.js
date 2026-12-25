// Week 5 - REST API lab (Express Application to Create REST API)
// This is the Week 5 index file (the lab calls it Week5index.js).
// It builds on the Week 4 Mongoose functions in Week4Lab.js.
//
// Run: npm install express mongoose   then   node index.js
// Server runs on http://localhost:5001

const express = require('express');
const fs = require('fs');
const app = express();

// Built-in middleware for parsing form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ---------- Exercise 1: basic Express app ----------
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

// ---------- Exercise 2: more routes and URL parameters ----------
app.get('/about', function (req, res) {
    res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', function (req, res) {
    res.send(req.params);
});

// ---------- Exercise 3: read the Students.json file ----------
app.get('/GetStudents', (req, res) => {
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }
        res.status(200).json({
            status: true,
            statusCode: 200,
            requestedAt: new Date().toISOString(),
            requestUrl: req.originalUrl,
            requestMethod: req.method,
            studentData: JSON.parse(data)
        });
    });
});

// Search the JSON file by id: /GetStudent/1
app.get('/GetStudent/:id', (req, res) => {
    console.log('GetStudent called');
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }
        const students = JSON.parse(data);
        const student = students['Student' + req.params.id];
        console.log(student);
        if (student) {
            res.status(200).json(student);
        } else {
            res.status(404).json({
                status: false,
                statusCode: 404,
                message: 'Student Not Found',
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method
            });
        }
    });
});

// ---------- Exercise 3 (POST): the student form ----------
app.get('/studentinfo', (req, res) => {
    res.sendFile('StudentInfo.html', { root: __dirname });
});

app.post('/submit-data', (req, res) => {
    const name = req.body.firstName + ' ' + req.body.lastName;
    const age = req.body.myAge;
    const Gender = ' Gender: ' + req.body.gender;
    const qual = 'Qualification: ' + req.body.Qual;
    console.log(req.body.Qual);
    res.send({
        status: true,
        message: 'Form Details',
        data: {
            name: name,
            age: age,
            gender: Gender,
            qualification: qual
        }
    });
});

// ---------- MongoDB part: reuse the Week 4 functions ----------
const mongoose = require('mongoose');
const {
    insertOne,
    insertMany,
    findAll,
    countDocuments,
    findFemalesOver30,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4Lab');

// Put your own MongoDB Atlas connection string here.
//const MONGO_URI = 'mongodb://localhost:27017/Week8';
const MONGO_URI = 'mongodb+srv://apmarch2000_db_user:<YOUR_PASSWORD>@cluster0.scouust.mongodb.net/Employee';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

// Show the employee form
app.get('/Showform', (req, res) => {
    res.sendFile('PersonForm.html', { root: __dirname });
});

// POST REST API: insert one person using the form data
app.post('/insertOne', async (req, res) => {
    try {
        const result = await insertOne(
            req.body.name,
            req.body.age,
            req.body.gender,
            req.body.salary
        );
        res.status(201).json({
            status: true,
            message: 'Person inserted successfully',
            data: result
        });
    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// GET REST API: find all records
app.get('/persons', async (req, res) => {
    try {
        console.log('calling all find');
        const result = await findAll();
        res.json(result);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ---------- Portfolio activity: extra endpoints ----------
// POST: insert many sample employees
app.post('/insertMany', async (req, res) => {
    try {
        const result = await insertMany();
        res.status(201).json({
            status: true,
            message: 'Many persons inserted successfully',
            data: result
        });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
});

// GET: all female employees aged 30 or above
app.get('/females-over-30', async (req, res) => {
    try {
        const result = await findFemalesOver30();
        res.json(result);
    } catch (err) {
        res.status(500).json(err);
    }
});

// GET: total number of employee records
app.get('/count', async (req, res) => {
    try {
        const count = await countDocuments();
        res.json({ status: true, totalDocuments: count });
    } catch (err) {
        res.status(500).json(err);
    }
});

// PUT: update many records (all females' salary to 5555, from Week 4)
app.put('/updateMany', async (req, res) => {
    try {
        const result = await updateManyPersons();
        res.json({ status: true, message: 'Records updated', data: result });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
});

// DELETE: delete many records (age 45 or above, from Week 4)
app.delete('/deleteMany', async (req, res) => {
    try {
        const result = await deleteManyPersons();
        res.json({ status: true, message: 'Records deleted', data: result });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
});

// Start server
const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
