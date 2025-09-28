import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/ViewItems.css";

function ViewItems() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("itemCode");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchAllItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [items, searchTerm, selectedClass, selectedLocation, sortBy, sortOrder]);

  const fetchAllItems = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/search/item");
      const allItems = response.data || [];
      
      // Remove duplicates by itemCode
      const uniqueItems = allItems.filter((item, index, arr) => 
        arr.findIndex(i => i.itemCode === item.itemCode) === index
      );
      
      setItems(uniqueItems);
      setError(null);
    } catch (err) {
      setError("Error fetching items");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = [...items];

    // Search filter - real-time as user types
    if (searchTerm.trim()) {
      filtered = filtered.filter(item => 
        item.itemDesc?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.itemCode?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Class filter
    if (selectedClass) {
      filtered = filtered.filter(item => item.itemClass === selectedClass);
    }

    // Location filter
    if (selectedLocation) {
      filtered = filtered.filter(item => item.itemLocation === selectedLocation);
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue = a[sortBy] || '';
      let bValue = b[sortBy] || '';
      
      if (sortBy === 'itemCost' || sortBy === 'itemSell') {
        aValue = parseFloat(aValue) || 0;
        bValue = parseFloat(bValue) || 0;
      } else {
        aValue = aValue.toString().toLowerCase();
        bValue = bValue.toString().toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredItems(filtered);
  };

  const getUniqueClasses = () => {
    const classes = [...new Set(items.map(item => item.itemClass).filter(Boolean))];
    return classes.sort();
  };

  const getUniqueLocations = () => {
    const locations = [...new Set(items.map(item => item.itemLocation).filter(Boolean))];
    return locations.sort();
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedClass("");
    setSelectedLocation("");
    setSortBy("itemCode");
    setSortOrder("asc");
  };

  const exportToCSV = () => {
    const headers = ["Item Code", "Description", "Class", "Cost", "Sell Price", "Location", "Date In", "Expiry", "Interest"];
    const csvData = [
      headers.join(","),
      ...filteredItems.map(item => [
        item.itemCode,
        `"${item.itemDesc || ''}"`,
        item.itemClass || '',
        item.itemCost || '',
        item.itemSell || '',
        item.itemLocation || '',
        item.dateIN || '',
        item.expiry || '',
        item.interest || ''
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvData], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `items_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="view-items-container">
      <div className="view-items-header">
        <h1 className="page-title">View Items</h1>
        <div className="header-actions">
          <button onClick={fetchAllItems} className="refresh-button" disabled={loading}>
            {loading ? 'Loading...' : 'Refresh'}
          </button>
          <button onClick={exportToCSV} className="export-button" disabled={filteredItems.length === 0}>
            Export CSV
          </button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filters-card">
          <h3 className="filters-title">Filters & Search</h3>
          
          <div className="filters-grid">
            <div className="filter-group">
              <label>Search:</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by code or description..."
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Class:</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="filter-select"
              >
                <option value="">All Classes</option>
                {getUniqueClasses().map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Location:</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="filter-select"
              >
                <option value="">All Locations</option>
                {getUniqueLocations().map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Sort By:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="itemCode">Item Code</option>
                <option value="itemDesc">Description</option>
                <option value="itemClass">Class</option>
                <option value="itemCost">Cost</option>
                <option value="itemSell">Sell Price</option>
                <option value="itemLocation">Location</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Order:</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="filter-select"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>

            <div className="filter-group">
              <button onClick={clearFilters} className="clear-filters-button">
                Clear All Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      {/* Items Display */}
      <div className="items-display-section">
        <div className="items-summary">
          <h2>Items Overview</h2>
          <div className="summary-stats">
            <div className="stat-card">
              <span className="stat-number">{filteredItems.length}</span>
              <span className="stat-label">Total Items</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                ${filteredItems.reduce((sum, item) => sum + (parseFloat(item.itemCost) || 0), 0).toFixed(2)}
              </span>
              <span className="stat-label">Total Cost Value</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                ${filteredItems.reduce((sum, item) => sum + (parseFloat(item.itemSell) || 0), 0).toFixed(2)}
              </span>
              <span className="stat-label">Total Sell Value</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner">Loading items...</div>
          </div>
        ) : (
          <div className="items-table-container">
            <table className="items-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Description</th>
                  <th>Class</th>
                  <th>Cost</th>
                  <th>Sell Price</th>
                  <th>Location</th>
                  <th>Date In</th>
                  <th>Interest</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr key={item.itemCode || index} className="item-row">
                    <td className="item-code-cell">{item.itemCode}</td>
                    <td className="item-desc-cell">{item.itemDesc}</td>
                    <td>
                      <span className={`class-badge ${item.itemClass}`}>
                        {item.itemClass}
                      </span>
                    </td>
                    <td className="currency-cell">${(parseFloat(item.itemCost) || 0).toFixed(2)}</td>
                    <td className="currency-cell">${(parseFloat(item.itemSell) || 0).toFixed(2)}</td>
                    <td>{item.itemLocation}</td>
                    <td>{item.dateIN}</td>
                    <td>
                      <span className={`interest-badge ${item.interest}`}>
                        {item.interest}
                      </span>
                    </td>
                    <td>
                      <div className="status-indicators">
                        {item.expired && <span className="status-badge expired">Expired</span>}
                        {item.damaged && <span className="status-badge damaged">Damaged</span>}
                        {item.counted && <span className="status-badge counted">Counted</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredItems.length === 0 && !loading && (
              <div className="no-items">
                <span className="no-items-icon">🔍</span>
                <p>No items match your current filters</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewItems;