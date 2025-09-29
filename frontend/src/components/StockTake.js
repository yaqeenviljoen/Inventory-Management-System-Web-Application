import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "../styles/StockTake.css";

// Global state to persist changes across page visits
let globalStockTakeState = {};

function StockTake() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modifiedItems, setModifiedItems] = useState(new Map());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    // Real-time search filtering
    if (searchTerm.trim() === "") {
      setFilteredItems(items);
    } else {
      const filtered = items.filter(item =>
        item.itemDesc?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.itemCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.itemClass?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  }, [items, searchTerm]);

  // Function to update dashboard stats
  const updateDashboardStats = useCallback(() => {
    // Trigger a custom event to notify dashboard of changes
    window.dispatchEvent(new CustomEvent('stockTakeStatsChanged'));
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/search/item");
      const allItems = response.data || [];
      
      // Remove duplicates by itemCode
      const uniqueItems = allItems.filter((item, index, arr) => 
        arr.findIndex(i => i.itemCode === item.itemCode) === index
      );
      
      // Add mock quantities and apply persisted state
      const itemsWithQuantity = uniqueItems.map(item => {
        const currentQuantity = Math.floor(Math.random() * 100) + 10; // Mock current quantity
        const persistedState = globalStockTakeState[item.itemCode];
        
        return {
          ...item,
          currentQuantity,
          newQuantity: persistedState?.newQuantity !== undefined ? persistedState.newQuantity : "", // Start blank
          counted: persistedState?.counted !== undefined ? persistedState.counted : (item.counted || false)
        };
      });
      
      setItems(itemsWithQuantity);
    } catch (err) {
      setError("Error fetching items");
    } finally {
      setLoading(false);
    }
  };

  const handleCountedChange = (itemCode, isCounted) => {
    setItems(items.map(item =>
      item.itemCode === itemCode ? { ...item, counted: isCounted } : item
    ));
    
    // Update global state for persistence
    if (!globalStockTakeState[itemCode]) {
      globalStockTakeState[itemCode] = {};
    }
    globalStockTakeState[itemCode].counted = isCounted;
    
    // Track modified items
    const newModified = new Map(modifiedItems);
    const currentItem = items.find(item => item.itemCode === itemCode);
    newModified.set(itemCode, {
      ...currentItem,
      counted: isCounted,
      hasChanges: true
    });
    setModifiedItems(newModified);
    
    // Update dashboard stats
    updateDashboardStats();
  };

  const handleQuantityChange = (itemCode, newQuantity) => {
    const quantity = newQuantity === "" ? "" : Math.max(0, parseInt(newQuantity) || 0);
    
    setItems(items.map(item =>
      item.itemCode === itemCode ? { ...item, newQuantity: quantity } : item
    ));
    
    // Update global state for persistence
    if (!globalStockTakeState[itemCode]) {
      globalStockTakeState[itemCode] = {};
    }
    globalStockTakeState[itemCode].newQuantity = quantity;
    
    // Track modified items
    const newModified = new Map(modifiedItems);
    const currentItem = items.find(item => item.itemCode === itemCode);
    newModified.set(itemCode, {
      ...currentItem,
      newQuantity: quantity,
      hasChanges: true
    });
    setModifiedItems(newModified);
  };

  const handleQuantitySubmit = (itemCode, event) => {
    if (event.key === 'Enter') {
      const item = items.find(i => i.itemCode === itemCode);
      if (item && item.newQuantity !== "" && item.newQuantity !== item.currentQuantity) {
        // Auto-check counted when quantity is updated
        handleCountedChange(itemCode, true);
        setError("");
      }
    }
  };

  const getModifiedItemsData = () => {
    return Array.from(modifiedItems.values()).filter(item => item.hasChanges);
  };

  const handleSubmit = () => {
    const modifiedData = getModifiedItemsData();
    if (modifiedData.length === 0) {
      setError("No changes to submit");
      return;
    }
    setShowConfirmation(true);
  };

  const confirmSubmit = async () => {
    setLoading(true);
    try {
      const modifiedData = getModifiedItemsData();
      
      console.log("StockTake: Submitting stock take updates for", modifiedData.length, "items");
      
      // Actually update each item's counted status via API
      const updatePromises = modifiedData.map(async (item) => {
        try {
          const updateData = {
            counted: item.counted
          };
          
          // If quantity was changed, include it in the update
          if (item.newQuantity !== "" && item.newQuantity !== item.currentQuantity) {
            updateData.currentQuantity = item.newQuantity;
          }
          
          // Use the patch endpoint to update the item
          await axios.patch(`http://localhost:8000/edit/item/${item.itemCode}`, updateData);
          console.log(`Updated ${item.itemCode} stock take data:`, updateData);
        } catch (error) {
          console.error(`Failed to update ${item.itemCode}:`, error);
          throw error;
        }
      });
      
      // Wait for all updates to complete
      await Promise.all(updatePromises);
      
      setShowConfirmation(false);
      setShowSuccess(true);
      setModifiedItems(new Map());
      
      // Update the current quantities to match new quantities for items that changed
      setItems(items.map(item => {
        const modified = modifiedItems.get(item.itemCode);
        if (modified && modified.hasChanges && modified.newQuantity !== "") {
          return { ...item, currentQuantity: modified.newQuantity };
        }
        return item;
      }));
      
      // Clear the global state since changes are now persisted
      Object.keys(globalStockTakeState).forEach(itemCode => {
        if (modifiedData.some(item => item.itemCode === itemCode)) {
          delete globalStockTakeState[itemCode];
        }
      });
      
      // Notify dashboard to update stats
      console.log("StockTake: Notifying dashboard of changes");
      window.dispatchEvent(new CustomEvent('stockTakeStatsChanged'));
      window.dispatchEvent(new CustomEvent('inventoryChanged'));
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);

    } catch (err) {
      console.error("Error submitting stock take:", err);
      setError("Error submitting stock take: " + (err.response?.data?.message || err.message));
      setShowConfirmation(false);
    } finally {
      setLoading(false);
    }
  };

  const resetChanges = () => {
    // Clear global state and fetch fresh data
    globalStockTakeState = {};
    fetchItems();
    setModifiedItems(new Map());
    setError("");
    updateDashboardStats();
  };

  return (
    <div className="stock-take-container">
      <h1 className="page-title">Stock Take</h1>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
          <button onClick={() => setError("")} className="close-error">×</button>
        </div>
      )}

      {showSuccess && (
        <div className="success-message">
          <span className="success-icon">✅</span>
          Stock take completed successfully for {modifiedItems.size} items!
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="modal-overlay">
          <div className="confirmation-modal">
            <h3>Confirm Stock Take</h3>
            <div className="changes-summary">
              <p><strong>Items to update:</strong> {getModifiedItemsData().length}</p>
              <div className="changed-items-list">
                {getModifiedItemsData().map(item => (
                  <div key={item.itemCode} className="changed-item">
                    <div className="item-info">
                      <span className="item-code">{item.itemCode}</span>
                      <span className="item-desc">{item.itemDesc}</span>
                    </div>
                    <div className="item-changes">
                      {item.currentQuantity !== item.newQuantity && (
                        <span className="quantity-change">
                          Qty: {item.currentQuantity} → {item.newQuantity}
                        </span>
                      )}
                      <span className={`count-status ${item.counted ? 'counted' : 'not-counted'}`}>
                        {item.counted ? 'Counted' : 'Not Counted'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowConfirmation(false)} className="cancel-button">
                Cancel
              </button>
              <button onClick={confirmSubmit} className="confirm-button">
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="controls-section">
        <div className="controls-card">
          <div className="search-section">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search items by code, description, or class..."
              className="search-input"
            />
          </div>

          <div className="action-buttons">
            <button onClick={handleSubmit} className="submit-button" disabled={modifiedItems.size === 0}>
              Submit Stock Take ({modifiedItems.size})
            </button>
            <button onClick={resetChanges} className="reset-button">
              Reset Changes
            </button>
          </div>
        </div>
      </div>

      {/* Items List */}
      <div className="items-section">
        <div className="items-header">
          <h2>Items ({filteredItems.length})</h2>
          {modifiedItems.size > 0 && (
            <div className="changes-indicator">
              {modifiedItems.size} items modified
            </div>
          )}
        </div>

        {loading ? (
          <div className="loading-container">Loading items...</div>
        ) : (
          <div className="items-table-container">
            <table className="items-table">
              <thead>
                <tr>
                  <th>Item Code</th>
                  <th>Description</th>
                  <th>Class</th>
                  <th>Location</th>
                  <th>Current Qty</th>
                  <th>New Qty</th>
                  <th>Counted</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr 
                    key={item.itemCode || index} 
                    className={`item-row ${modifiedItems.has(item.itemCode) ? 'modified' : ''}`}
                  >
                    <td className="item-code-cell">{item.itemCode}</td>
                    <td className="item-desc-cell">{item.itemDesc}</td>
                    <td>
                      <span className={`class-badge ${item.itemClass}`}>
                        {item.itemClass}
                      </span>
                    </td>
                    <td>{item.itemLocation}</td>
                    <td className="quantity-cell">{item.currentQuantity}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        value={item.newQuantity}
                        onChange={(e) => handleQuantityChange(item.itemCode, e.target.value)}
                        onKeyPress={(e) => handleQuantitySubmit(item.itemCode, e)}
                        className={`quantity-input ${item.newQuantity !== item.currentQuantity ? 'changed' : ''}`}
                      />
                    </td>
                    <td>
                      <div className="checkbox-container">
                        <label className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={item.counted || false}
                            onChange={(e) => handleCountedChange(item.itemCode, e.target.checked)}
                            className="counted-checkbox"
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredItems.length === 0 && !loading && (
              <div className="no-items">
                <span className="no-items-icon">🔍</span>
                <p>No items found matching your search</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default StockTake;