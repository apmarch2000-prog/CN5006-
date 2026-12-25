// Week 2 - MongoDB shell (mongosh) commands used in this lab.
// These are mongosh commands. Run them inside mongosh, not with node.
// Database: PeopleDB, Collection: people

// Show all databases and select PeopleDB
// show dbs
// use PeopleDB
// show collections

// Insert one document
db.people.insertOne({
  "First Name": "Marry",
  "Last Name": "Nelson",
  gender: "Female",
  age: 25,
  email: "g.nelson@randatmail.com",
  Education: "Master",
  salary: 53147,
  MaritalStatus: "Single"
});

// Insert many documents
db.people.insertMany([
  { "First Name": "John", gender: "Male", age: 30, Education: "BSc", salary: 42000, MaritalStatus: "Married" },
  { "First Name": "Sara", gender: "Female", age: 28, Education: "Master", salary: 48000, MaritalStatus: "Single" }
]);

// Find all documents
db.people.find();

// Update one and update many
db.people.updateOne({ "First Name": "Marry" }, { $set: { salary: 55000 } });
db.people.updateMany({ gender: "Female" }, { $set: { Education: "Master" } });

// Delete one and delete many
db.people.deleteOne({ "First Name": "John" });
db.people.deleteMany({ age: { $lt: 18 } });

// Aggregation 1: match - people with Education "Master" and age >= 21
db.people.aggregate([
  { $match: { Education: "Master", age: { $gte: 21 } } }
]);

// Aggregation 2: average age grouped by gender
db.people.aggregate([
  { $group: { _id: "$gender", Avg: { $avg: "$age" } } }
]);

// Aggregation 3: min and max age grouped by gender
db.people.aggregate([
  { $group: { _id: "$gender", MinAge: { $min: "$age" }, MaxAge: { $max: "$age" } } }
]);

// Aggregation 4: min, max and average salary grouped by gender
db.people.aggregate([
  {
    $group: {
      _id: "$gender",
      MaxSalary: { $max: "$salary" },
      MinSalary: { $min: "$salary" },
      AvgSalary: { $avg: "$salary" }
    }
  }
]);

// Lab task 1: search Education "Master", then avg/min/max age and
// avg/min/max salary grouped by marital status
db.people.aggregate([
  { $match: { Education: "Master" } },
  {
    $group: {
      _id: "$MaritalStatus",
      AvgAge: { $avg: "$age" },
      MinAge: { $min: "$age" },
      MaxAge: { $max: "$age" },
      AvgSalary: { $avg: "$salary" },
      MinSalary: { $min: "$salary" },
      MaxSalary: { $max: "$salary" }
    }
  }
]);

// Lab task 2: min, max and average salary of each age group of females
db.people.aggregate([
  { $match: { gender: "Female" } },
  {
    $group: {
      _id: "$age",
      MinSalary: { $min: "$salary" },
      MaxSalary: { $max: "$salary" },
      AvgSalary: { $avg: "$salary" }
    }
  }
]);

// Lab task 3: min, max and average salary of each age group of males
db.people.aggregate([
  { $match: { gender: "Male" } },
  {
    $group: {
      _id: "$age",
      MinSalary: { $min: "$salary" },
      MaxSalary: { $max: "$salary" },
      AvgSalary: { $avg: "$salary" }
    }
  }
]);

// Lab task 4: count married and unmarried females and males
db.people.aggregate([
  { $group: { _id: { gender: "$gender", MaritalStatus: "$MaritalStatus" }, count: { $sum: 1 } } }
]);
