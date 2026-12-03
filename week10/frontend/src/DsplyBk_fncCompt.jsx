import { useEffect, useState } from 'react';
import axios from 'axios';
import DisplayData from './DisplayData';

export default function FncDisplayBooks() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("https://crispy-robot-4q7gg47wgj74fqr9x-5000.app.github.dev/allbooks")
      .then((response) => setBooks(response.data))
      .catch((requestError) => {
        setError(requestError.response?.data?.error || "Failed to load books");
      });
  }, []);

  return (
    <div className="mt-3">
      {error && <div className="alert alert-danger">{error}</div>}
      <DisplayData Books={books} />
    </div>
  );
}
