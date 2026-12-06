
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");

  // Nginx reverse proxy handles backend requests
  const API_URL = "";

  const fetchEmployees = async () => {
    try {
      const response = await fetch(`${API_URL}/api/employees`);

      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await response.json();
      setEmployees(data);
      setError("");
    } catch {
      setError("Backend connection failed. Please check the server.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/employees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, role }),
      });

      if (!response.ok) {
        throw new Error("Unable to add employee");
      }

      setName("");
      setRole("");
      await fetchEmployees();
    } catch {
      setError("Unable to add employee. Please try again.");
    }
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>
      <p>DevSecOps Hands-on Project</p>

      <form onSubmit={addEmployee}>
        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Employee Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />

        <button type="submit">Add Employee</button>
      </form>

      {error && <p className="error">{error}</p>}

      <h2>Employee List</h2>

      {employees.map((employee) => (
        <div className="employee" key={employee.id}>
          <strong>{employee.name}</strong>
          <span>{employee.role}</span>
        </div>
      ))}
    </div>
  );
}

export default App;

