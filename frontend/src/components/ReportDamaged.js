import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "../styles/ReportDamaged.css";

// Global state to persist changes across page visits
let globalDamagedState = {};

function ReportDamaged() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modifiedItems, setModifiedItems] = useState(new Set());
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
    window.dispatchEvent(new CustomEvent('damagedStatsChanged'));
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
      
      // Apply persisted damaged state
      const itemsWithState = uniqueItems.map(item => ({
        ...item,
        damaged: globalDamagedState[item.itemCode] !== undefined 
          ? globalDamagedState[item.itemCode] 
          : item.damaged || false
      }));
      
      setItems(itemsWithState);
    } catch (err) {
      setError("Error fetching items");
    } finally {
      setLoading(false);
    }
  };

  const handleDamagedChange = (itemCode, isDamaged) => {
    setItems(items.map(item =>
      item.itemCode === itemCode ? { ...item, damaged: isDamaged } : item
    ));
    
    // Update global state for persistence
    globalDamagedState[itemCode] = isDamaged;
    
    // Track modified items
    const newModified = new Set(modifiedItems);
    newModified.add(itemCode);
    setModifiedItems(newModified);
    
    // Update dashboard stats
    updateDashboardStats();
  };

  const getModifiedItemsData = () => {
    return items.filter(item => modifiedItems.has(item.itemCode));
  };

  const handleSubmit = () => {
    if (modifiedItems.size === 0) {
      setError("No changes to submit");
      return;
    }
    setShowConfirmation(true);
  };

  const confirmSubmit = async () => {
    setLoading(true);
    try {
      const modifiedItemsData = getModifiedItemsData();
      
      console.log("ReportDamaged: Submitting damage status updates for", modifiedItemsData.length, "items");
      
      // Actually update each item's damaged status via API
      const updatePromises = modifiedItemsData.map(async (item) => {
        try {
          // Use the patch endpoint to update the item's damaged status
          await axios.patch(`http://localhost:8000/edit/item/${item.itemCode}`, {
            damaged: item.damaged
          });
          console.log(`Updated ${item.itemCode} damaged status to:`, item.damaged);
        } catch (error) {
          console.error(`Failed to update ${item.itemCode}:`, error);
          throw error;
        }
      });
      
      // Wait for all updates to complete
      await Promise.all(updatePromises);
      
      setShowConfirmation(false);
      setShowSuccess(true);
      setModifiedItems(new Set());
      
      // Clear the global state since changes are now persisted
      Object.keys(globalDamagedState).forEach(itemCode => {
        if (modifiedItemsData.some(item => item.itemCode === itemCode)) {
          delete globalDamagedState[itemCode];
        }
      });
      
      // Notify dashboard to update stats
      console.log("ReportDamaged: Notifying dashboard of changes");
      window.dispatchEvent(new CustomEvent('damagedStatsChanged'));
      window.dispatchEvent(new CustomEvent('inventoryChanged'));
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);

    } catch (err) {
      console.error("Error updating damage status:", err);
      setError("Error updating damage status: " + (err.response?.data?.message || err.message));
      setShowConfirmation(false);
    } finally {
      setLoading(false);
    }
  };

  const resetChanges = () => {
    // Clear global state and fetch fresh data
    globalDamagedState = {};
    fetchItems();
    setModifiedItems(new Set());
    setError("");
    updateDashboardStats();
  };

  return (
    <div className="report-damaged-container">
      <h1 className="page-title">Report Damaged Items</h1>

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
          Damage status updated successfully for {modifiedItems.size} items!
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="modal-overlay">
          <div className="confirmation-modal">
            <h3>Confirm Damage Status Update</h3>
            <div className="changes-summary">
              <p><strong>Items to update:</strong> {modifiedItems.size}</p>
              <div className="changed-items-list">
                {getModifiedItemsData().map(item => (
                  <div key={item.itemCode} className="changed-item">
                    <span className="item-info">
                      {item.itemCode} - {item.itemDesc}
                    </span>
                    <span className={`damage-status ${item.damaged ? 'damaged' : 'not-damaged'}`}>
                      {item.damaged ? 'Damaged' : 'Not Damaged'}
                    </span>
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
              Update Damage Status ({modifiedItems.size})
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
                  <th>Cost</th>
                  <th>Sell Price</th>
                  <th>Current Status</th>
                  <th>Damaged</th>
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
                    <td className="currency-cell">${(parseFloat(item.itemCost) || 0).toFixed(2)}</td>
                    <td className="currency-cell">${(parseFloat(item.itemSell) || 0).toFixed(2)}</td>
                    <td>
                      <span className={`status-badge ${item.damaged ? 'damaged' : 'good'}`}>
                        {item.damaged ? 'Damaged' : 'Good'}
                      </span>
                    </td>
                    <td>
                      <div className="checkbox-container">
                        <label className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={item.damaged || false}
                            onChange={(e) => handleDamagedChange(item.itemCode, e.target.checked)}
                            className="damage-checkbox"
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

export default ReportDamaged;