# Week 4 - Mongoose Lab (added notes)

Student: Anil Pariyar. Module: CN5006.

## What the lab asked
Connect Node.js to MongoDB with Mongoose and do CRUD work on a Person collection:
1. Insert one document.
2. Insert many documents.
3. Show all documents (sorted by salary, with a limit).
4. Find females aged 30 or above.
5. Count all documents.
6. Delete documents for a given condition (age 45 or above in the code).
7. Update all females and set their salary to 5555.

Portfolio activity: add a new field `city` to the Person schema, insert city
values for at least three records, and write a query that shows only the
people from one city.

## Files
- `index.js` - small part already in the repo (the findByCity query).
- `Week4Lab.js` - ADDED: the full lab code in one file, with the city field in
  the schema and all the functions above. It also exports the functions,
  because the Week 5 REST API lab reuses this file.

## How to run
```
npm install mongoose
node Week4Lab.js
```
First put your own MongoDB Atlas connection string in the MONGO_URI line
(or use the local MongoDB line in the file).

## Functions used (simple explanation)
- `save()` - saves one new document to the collection.
- `insertMany()` - inserts many documents in one call.
- `find()` - reads documents. We can sort them, select fields and limit the number.
- `countDocuments()` - counts how many documents are in the collection.
- `deleteMany()` - deletes all documents that match a condition.
- `updateMany()` - updates all documents that match a condition.
- The schema is the shape of a document. Adding `city: String` means every
  person can now have a city value.

## Screenshots still needed (Anil must capture these himself)
- The modified schema showing the city field.
- The code used to insert records.
- The query used to get records by city.
- Terminal output showing the query results.
- MongoDB Compass (or Atlas) showing the records with the city field filled.
