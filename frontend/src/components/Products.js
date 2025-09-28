import React, { useState, useEffect } from "react";
import axios from "axios";
//import "../styles/Products.css";

function Products() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    itemCode: "",
    itemDesc: "",
    itemClass: "",
    itemCost: "",
    itemSell: "",
    itemLocation: "",
    itemOrder: "",
    dateIN: "",
    expiry: "",
    expired: false,
    interest: "normal",
    counted: false,
    damaged: false
  });

  useEffect(() => {
    fetchAllItems();
  }, []);

  const fetchAllItems = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/search/item");
      setItems(response.data || []);
      setError(null);
    } catch (err) {
      setError("Error fetching items");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const searchItems = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/search/item", {
        params: { itemDesc: searchTerm }
      });
      setItems(response.data || []);
      setError(null);
    } catch (err) {
      setError("Error searching items");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async () => {
    setLoading(true);
    try {
      await axios.post("http://localhost:8000/add/items/single", {
        ...newItem,
        itemCost: parseFloat(newItem.itemCost) || 0,
        itemSell: parseFloat(newItem.itemSell) || 0
      });
      setNewItem({
        itemCode: "",
        itemDesc: "",
        itemClass: "",
        itemCost: "",
        itemSell: "",
        itemLocation: "",
        itemOrder: "",
        dateIN: "",
        expiry: "",
        expired: false,
        interest: "normal",
        counted: false,
        damaged: false
      });
      setShowAddForm(false);
      fetchAllItems();
      setError(null);
    } catch (err) {
      setError("Error adding item");
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (itemCode) => {
    if (window.confirm(`Are you sure you want to delete item ${itemCode}?`)) {
      try {
        await axios.delete(`http://localhost:8000/delete/item/${itemCode}`);
        fetchAllItems();
        setError(null);
      } catch (err) {
        setError("Error deleting item");
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchItems();
    }
  };

  const resetSearch = () => {
    setSearchTerm("");
    fetchAllItems();
  };

  return (
    <div className="products-container">
      <div className="products-header">
        <h1 className="page-title">Products Management</h1>
        <button 
          className="add-button"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : 'Add New Item'}
        </button>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search items by description..."
            className="search-input"
          />
          <button onClick={searchItems} className="search-button" disabled={loading}>
            Search
          </button>
          <button onClick={resetSearch} className="reset-button">
            Show All
          </button>
        </div>
      </div>

      {/* Add Item Form */}
      {showAddForm && (
        <div className="add-form-section">
          <div className="form-card">
            <h3 className="form-title">Add New Item</h3>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Item Code"
                value={newItem.itemCode}
                onChange={(e) => setNewItem({...newItem, itemCode: e.target.value})}
                className="form-input"
              />
              <input
                type="text"
                placeholder="Description"
                value={newItem.itemDesc}
                onChange={(e) => setNewItem({...newItem, itemDesc: e.target.value})}
                className="form-input"
              />
              <select
                value={newItem.itemClass}
                onChange={(e) => setNewItem({...newItem, itemClass: e.target.value})}
                className="form-input"
              >
                <option value="">Select Class</option>
                <option value="food">Food</option>
                <option value="care">Care</option>
                <option value="med">Medical</option>
                <option value="clothing">Clothing</option>
                <option value="toys">Toys</option>
              </select>
              <input
                type="number"
                step="0.01"
                placeholder="Cost Price"
                value={newItem.itemCost}
                onChange={(e) => setNewItem({...newItem, itemCost: e.target.value})}
                className="form-input"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Sell Price"
                value={newItem.itemSell}
                onChange={(e) => setNewItem({...newItem, itemSell: e.target.value})}
                className="form-input"
              />
              <input
                type="text"
                placeholder="Location"
                value={newItem.itemLocation}
                onChange={(e) => setNewItem({...newItem, itemLocation: e.target.value})}
                className="form-input"
              />
            </div>
            <button onClick={addItem} className="submit-button" disabled={loading}>
              Add Item
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      {/* Items List */}
      <div className="items-section">
        <div className="items-header">
          <h2>Items ({items.length})</h2>
          {loading && <div className="loading-spinner">Loading...</div>}
        </div>

        <div className="items-grid">
          {items.map((item, index) => (
            <div key={item.itemCode || index} className="item-card">
              <div className="item-header">
                <h4 className="item-code">{item.itemCode}</h4>
                <span className={`item-class-badge ${item.itemClass}`}>
                  {item.itemClass}
                </span>
              </div>
              <div className="item-description">
                {item.itemDesc}
              </div>
              <div className="item-details">
                <div className="detail-row">
                  <span className="detail-label">Cost:</span>
                  <span className="detail-value">${item.itemCost?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Sell:</span>
                  <span className="detail-value">${item.itemSell?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">{item.itemLocation || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Date In:</span>
                  <span className="detail-value">{item.dateIN || 'N/A'}</span>
                </div>
              </div>
              <div className="item-actions">
                <button 
                  className="delete-button"
                  onClick={() => deleteItem(item.itemCode)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {items.length === 0 && !loading && (
          <div className="no-items">
            <span className="no-items-icon">📦</span>
            <p>No items found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;