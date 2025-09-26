import React, { useState } from "react";
import axios from "axios";

function EmployeeSearch() {
  const [emplID, setEmplID] = useState("JHNALC002");
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState(null);

  const searchEmployee = async () => {
    try {
      const response = await axios.get("http://localhost:8000/search/employee", {
        params: { emplID }
      });
      setEmployee(response.data);
      setError(null);
    } catch (err) { 
      setError("Error fetching employee");
      setEmployee(null);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Employee</h2>
      <input
        type="text"
        value={emplID}
        onChange={(e) => setEmplID(e.target.value)}
        placeholder="Enter Employee ID"
      />
      <button onClick={searchEmployee}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {employee && (
        <pre style={{ background: "#f4f4f4", padding: "10px" }}>
          {JSON.stringify(employee, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default EmployeeSearch;
