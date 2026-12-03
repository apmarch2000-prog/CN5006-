import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from "react-router-dom";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const requestStarted = useRef(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (requestStarted.current) return;
    requestStarted.current = true;

    axios.post(`http://localhost:5000/deleteBook/${id}`)
      .then(() => navigate("/DisplayBooksF1", { replace: true }))
      .catch((requestError) => {
        setError(requestError.response?.data?.error || "Failed to delete book");
      });
  }, [id, navigate]);

  return (
    <div className="mt-4">
      {error ? (
        <div className="alert alert-danger">
          {error}
          <button
            className="btn btn-secondary ms-3"
            onClick={() => navigate("/DisplayBooksF1")}
          >
            Back
          </button>
        </div>
      ) : (
        <p>Deleting book...</p>
      )}
    </div>
  );
}

