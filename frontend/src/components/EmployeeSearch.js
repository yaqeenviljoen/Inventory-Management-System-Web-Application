import React, { useState } from "react";
import axios from "axios";
import "../styles/EmployeeSearch.css"

function EmployeeSearch() {
  const [emplID, setEmplID] = useState("JHNALC002");
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchEmployee = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/search/employee", {
        params: { emplID }
      });
      
      const allEmployees = response.data || [];
      // Remove duplicates by emplID
      const uniqueEmployees = allEmployees.filter((employee, index, arr) => 
        arr.findIndex(e => e.emplID === employee.emplID) === index
      );
      
      setEmployee(uniqueEmployees);
      setError(null);
    } catch (err) { 
      setError("Error fetching employee");
      setEmployee(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchEmployee();
    }
  };

  return (
    <div className="employee-search-container">
      <div className="search-card">
        <h2 className="page-title">Employee Search</h2>
        
        <div className="search-section">
          <div className="input-group">
            <input
              type="text"
              value={emplID}
              onChange={(e) => setEmplID(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter Employee ID (e.g., JHNALC002)"
              className="search-input"
              disabled={loading}
            />
            <button 
              onClick={searchEmployee} 
              className={`search-button ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {employee && employee.length > 0 && (
          <div className="results-section">
            <h3 className="results-title">Employee Details</h3>
            {employee.map((emp, index) => (
              <div key={index} className="employee-card">
                <div className="employee-header">
                  <h4 className="employee-name">{emp.emplName}</h4>
                  <span className={`employee-badge ${emp.emplClass}`}>
                    {emp.emplClass}
                  </span>
                </div>
                <div className="employee-details">
                  <div className="detail-item">
                    <span className="detail-label">Employee ID:</span>
                    <span className="detail-value">{emp.emplID}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{emp.emplEmail}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{emp.emplPhone}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{emp.emplLocation}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {employee && employee.length === 0 && (
          <div className="no-results">
            <span className="no-results-icon">🔍</span>
            <p>No employee found with ID: {emplID}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeSearch;