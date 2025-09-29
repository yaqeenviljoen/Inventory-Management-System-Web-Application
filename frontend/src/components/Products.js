import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Products.css";

function Products() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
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
    interest: "normal", // Set default to normal
    counted: false,
    damaged: false
  });

  useEffect(() => {
    fetchAllItems();
  }, []);

  useEffect(() => {
    // Real-time search filtering
    if (searchTerm.trim() === "") {
      setFilteredItems(items);
    } else {
      const filtered = items.filter(item =>
        item.itemDesc?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  }, [items, searchTerm]);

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

  const addItem = async () => {
    if (!newItem.itemCode || !newItem.itemDesc) {
      setError("Item Code and Description are required");
      return;
    }
    
    setLoading(true);
    try {
      const itemData = {
        ...newItem,
        itemCost: parseFloat(newItem.itemCost) || 0,
        itemSell: parseFloat(newItem.itemSell) || 0,
        interest: newItem.interest || 'normal'
      };
      
      await axios.post("http://localhost:8000/add/items/single", itemData);
      
      // Reset form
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
        interest: "normal", // Include interest in reset
        counted: false,
        damaged: false
      });
      setShowAddForm(false);
      
      // Refresh items list
      await fetchAllItems();
      
      // Notify dashboard to update stats
      window.dispatchEvent(new CustomEvent('inventoryChanged'));
      
      setError(null);
    } catch (err) {
      console.error("Error adding item:", err);
      setError("Error adding item: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (itemCode) => {
    if (window.confirm(`Are you sure you want to delete item ${itemCode}?`)) {
      setLoading(true);
      try {
        await axios.delete(`http://localhost:8000/delete/item/${itemCode}`);
        
        // Refresh items list
        await fetchAllItems();
        
        // Notify dashboard to update stats
        window.dispatchEvent(new CustomEvent('inventoryChanged'));
        
        setError(null);
      } catch (err) {
        console.error("Error deleting item:", err);
        setError("Error deleting item: " + (err.response?.data?.message || err.message));
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="products-container">
      <div className="products-header">
        <h1 className="page-title">Products Management</h1>
        <button 
          className="add-button"
          onClick={() => setShowAddForm(!showAddForm)}
          disabled={loading}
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
            placeholder="Search items by description..."
            className="search-input"
          />
          <div className="search-info">
            {searchTerm && `${filteredItems.length} items found`}
          </div>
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
                placeholder="Item Code *"
                value={newItem.itemCode}
                onChange={(e) => setNewItem({...newItem, itemCode: e.target.value})}
                className="form-input"
                required
              />
              <input
                type="text"
                placeholder="Description *"
                value={newItem.itemDesc}
                onChange={(e) => setNewItem({...newItem, itemDesc: e.target.value})}
                className="form-input"
                required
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
              <select
                value={newItem.interest}
                onChange={(e) => setNewItem({...newItem, interest: e.target.value})}
                className="form-input"
              >
                <option value="">Select Interest Level</option>
                <option value="slow">Slow</option>
                <option value="normal">Normal</option>
                <option value="fast">Fast</option>
              </select>
            </div>
            <button onClick={addItem} className="submit-button" disabled={loading}>
              {loading ? 'Adding...' : 'Add Item'}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
          <button onClick={() => setError(null)} className="close-error">×</button>
        </div>
      )}

      {/* Items List */}
      <div className="items-section">
        <div className="items-header">
          <h2>Items ({filteredItems.length})</h2>
          {loading && <div className="loading-spinner">Loading...</div>}
        </div>

        <div className="items-grid">
          {filteredItems.map((item, index) => (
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
                  <span className="detail-value">${(parseFloat(item.itemCost) || 0).toFixed(2)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Sell:</span>
                  <span className="detail-value">${(parseFloat(item.itemSell) || 0).toFixed(2)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">{item.itemLocation || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Interest:</span>
                  <span className="detail-value">{item.interest || 'normal'}</span>
                </div>
              </div>
              <div className="item-actions">
                <button 
                  className="delete-button"
                  onClick={() => deleteItem(item.itemCode)}
                  disabled={loading}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && !loading && (
          <div className="no-items">
            <span className="no-items-icon">📦</span>
            <p>{searchTerm ? 'No items match your search' : 'No items found'}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;