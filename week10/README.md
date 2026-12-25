# Week 10 - Online Library App (MERN)

Student: Anil Pariyar. Module: CN5006.

## What this app is
This is a full stack Online Library application. It is built with the
MERN stack: MongoDB, Express, React and Node.js. The user can see all
books, add a new book, update a book and delete a book.

## Structure
```
week10/
  backend/
    connection.js   connects to MongoDB Atlas with Mongoose
    schema.js       the Book schema (booktitle, PubYear, author, Topic, formate)
    server.js       the Express server and all the API routes
    package.json    express, mongoose, cors
  frontend/         a Vite + React app
    src/
      AddBook.jsx            add a new book form
      DisplayData.jsx        show all books
      DsplyBk_fncCompt.jsx   display books (functional component)
      BookUpdate.jsx         update a book
      Delete_Book.jsx        delete a book
      App.jsx, main.jsx      app start and routes
    package.json    react, axios, bootstrap, react-router-dom
```

## Backend routes (server.js)
- GET `/` - default message
- GET `/about` - about text, also counts the documents
- GET `/allbooks` - all books as JSON
- GET `/getbook/:id` - one book by id
- POST `/addbooks` - add a new book
- POST `/updatebook/:id` - update a book by id
- There are also older versions of two routes: `/allbooksold` and
  `/getbookold/:id`.

## How to run
Backend:
```
cd backend
npm install
node server.js
```
The backend connects to MongoDB Atlas. The connection string is in
connection.js (it can also be set with the MONG_URI environment variable).

Frontend (in a second terminal):
```
cd frontend
npm install
npm run dev
```
Then open the address shown by Vite, usually http://localhost:5173.

## How it works (simple)
The React pages use axios to call the Express API. Express talks to
MongoDB through the Mongoose model in schema.js. For example, the book
list page calls GET /allbooks, Express runs Books.find(), and the books
are sent back as JSON and shown in a table.

## Note
The Week 10 lab tutorial PDF could not be downloaded from Moodle, so
this README is written from the code in this folder. The code itself was
already complete in the repo.

## Screenshots still needed (Anil must capture these himself)
- The book list page showing all books.
- The add book form and the new book in the list after adding.
- The update book page and the changed book.
- A book deleted from the list.
- MongoDB Atlas showing the BookCollection2 collection.
