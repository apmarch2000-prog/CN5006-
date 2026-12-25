import { useState, useEffect } from "react";

// Portfolio task (Week 9): a functional component that calls the
// GET /api/persons/count REST API on the backend and displays the
// total number of employees in the React application.
function EmpCount() {
  const [count, setCount] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/persons/count")
      .then((response) => response.json())
      .then((data) => setCount(data.totalDocuments))
      .catch((err) => {
        console.error(err);
        setError("Unable to connect to server");
      });
  }, []);

  return (
    <div>
      <h2>Total Employees</h2>
      {error ? (
        <p>{error}</p>
      ) : count === null ? (
        <p>Loading...</p>
      ) : (
        <p>
          There are <strong>{count}</strong> employees in the database.
        </p>
      )}
    </div>
  );
}

export default EmpCount;
