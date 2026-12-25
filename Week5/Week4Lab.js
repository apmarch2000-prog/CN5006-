// Week 4 - Mongoose lab (full code, following the lab manual)
// Person schema with the portfolio extension: the city field.
// Functions: insertOne, insertMany, findAll, findFemalesOver30,
// countDocuments, deleteManyPersons, updateManyPersons, findByCity.
// The functions are exported so the Week 5 REST API lab can reuse them.
//
// Before running: put your own MongoDB Atlas connection string below,
// or use the local MongoDB line.
// This copy is used by the Week 5 REST API (index.js requires it).
// Run the Week 5 app with: node index.js

const mongoose = require('mongoose');

//const MONGO_URI = 'mongodb://localhost:27017/Week8';
const MONGO_URI = 'mongodb+srv://apmarch2000_db_user:<YOUR_PASSWORD>@cluster0.scouust.mongodb.net/Employee';

const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number,
    // Portfolio activity: new field added to the schema
    city: String
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

// Task 1: insert one document (save)
// The Week 5 REST API calls insertOne with values from the form,
// so the values are parameters. Default values are used when
// the function is called with no values (Week 4 style).
async function insertOne(name = 'Yousuf', age = 44, gender = 'Male', salary = 3456, city = 'London') {
    const doc1 = new Person({
        name: name,
        age: age,
        gender: gender,
        salary: salary,
        city: city
    });
    const savedDoc = await doc1.save();
    console.log('One document inserted');
    console.log(savedDoc);
    return savedDoc;
}

// Task 2: insert many documents (insertMany)
// Three of these records have the city field filled (portfolio task 2).
async function insertMany() {
    const manypersons = [
        { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456, city: 'London' },
        { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000, city: 'London' },
        { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402, city: 'Manchester' },
        { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519, city: 'Birmingham' }
    ];
    const result = await Person.insertMany(manypersons);
    console.log('Many documents inserted');
    console.log(result);
    return result;
}

// Task 3: find all documents, sorted by salary, limited
async function findAll() {
    const docs = await Person.find({})
        .sort({ salary: 1 }) // sort by salary ascending
        .select('name salary age gender city')
        .limit(100);
    console.log('Showing multiple documents');
    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary, doc.city);
    });
    return docs;
}

// Task 4: find females aged 30 or above
async function findFemalesOver30() {
    const givenAge = 30;
    const docs = await Person.find({
        gender: 'Female',
        age: { $gte: givenAge }
    })
        .sort({ salary: 1 })
        .select('name salary age')
        .limit(10);
    console.log(`Females aged ${givenAge} or above:`);
    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });
    return docs;
}

// Task 5: count all documents
async function countDocuments() {
    const count = await Person.countDocuments();
    console.log('Total Documents Count:', count);
    return count;
}

// Task 6: delete documents where age >= 45
async function deleteManyPersons() {
    const result = await Person.deleteMany({
        age: { $gte: 45 }
    });
    console.log('Deleted documents:', result);
    return result;
}

// Task 7: update all females and set their salary to 5555
async function updateManyPersons() {
    const result = await Person.updateMany(
        { gender: 'Female' },
        { salary: 5555 }
    );
    console.log('Update successful');
    console.log(result);
    return result;
}

// Portfolio task 3: query to display only people from a specific city
async function findByCity() {
    const docs = await Person.find({ city: 'London' });
    console.log('People from London:');
    console.log(docs);
    return docs;
}

async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log(`Connected to ${MONGO_URI}`);
        await insertOne();
        await insertMany();
        await findAll();
        await findFemalesOver30();
        await countDocuments();
        await deleteManyPersons();
        await updateManyPersons();
        await findByCity();
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await mongoose.connection.close();
        console.log('Connection closed');
    }
}

// Only run main() when this file is run directly (node Week4Lab.js),
// not when Week 5 requires it as a module.
if (require.main === module) {
    main();
}

module.exports = {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons,
    findByCity,
    Person
};
