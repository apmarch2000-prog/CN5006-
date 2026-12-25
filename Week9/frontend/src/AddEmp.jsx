import { useState } from "react";

function AddEmployee() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    salary: "",
  });

  // for controlled input, note e.target.value
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // for handling the submit event
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5001/api/persons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        alert("Employee inserted successfully");
        console.log(data);
        // Clear form fields
        setFormData({ name: "", age: "", gender: "", salary: "" });
      } else {
        alert("Failed to insert employee");
        console.error(data);
      }
    } catch (error) {
      alert("Unable to connect to server");
      console.error(error);
    }
  };

  // return the component visual
  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Employee</h2>
      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
      <input name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
      <input name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} />
      <input name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} />
      <button type="submit">Add Employee</button>
    </form>
  );
}

// must export it
export default AddEmployee;
