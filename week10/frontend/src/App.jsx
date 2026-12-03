import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Book_Form from "./AddBook";
import Book_UpDateForm from "./BookUpdate";
import FncDisplayBooks from "./DsplyBk_fncCompt";
import DeleteBook from "./Delete_Book";

export default function App() {
  return (
    <Router>
      <div className="container">
        <h2 className="text-center my-3">On-Line Book Library using React</h2>
        <nav className="navbar navbar-expand-lg navbar-dark bg-success rounded px-3">
          <Link to="/" className="navbar-brand">Add a Book</Link>
          <Link to="/DisplayBooksF1" className="navbar-brand">Display All Books</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Book_Form />} />
          <Route path="/edit/:id" element={<Book_UpDateForm />} />
          <Route path="/Delete/:id" element={<DeleteBook />} />
          <Route path="/DisplayBooksF1" element={<FncDisplayBooks />} />
        </Routes>
      </div>
    </Router>
  );
}