import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/TransferStock.css";

function TransferStock() {
  const [branches, setBranches] = useState([]);
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [sourceBranch, setSourceBranch] = useState("");
  const [targetBranch, setTargetBranch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchBranches();
    fetchItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [items, searchTerm, sourceBranch]);

  const fetchBranches = async () => {
    try {
      const response = await axios.get("http://localhost:8000/search/branch");
      const allBranches = response.data || [];
      
      // Remove duplicates by branchID
      const uniqueBranches = allBranches.filter((branch, index, arr) => 
        arr.findIndex(b => b.branchID === branch.branchID) === index
      );
      
      setBranches(uniqueBranches);
    } catch (err) {
      setError("Error fetching branches");
    }
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/search/item");
      const allItems = response.data || [];
      
      // Remove duplicates by itemCode
      const uniqueItems = allItems.filter((item, index, arr) => 
        arr.findIndex(i => i.itemCode === item.itemCode) === index
      );
      
      setItems(uniqueItems);
    } catch (err) {
      setError("Error fetching items");
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = items;

    // Filter by source branch location
    if (sourceBranch) {
      filtered = filtered.filter(item => item.itemLocation === sourceBranch);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.itemDesc?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.itemCode?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  };

  const handleItemSelect = (item) => {
    const isSelected = selectedItems.find(si => si.itemCode === item.itemCode);
    if (isSelected) {
      setSelectedItems(selectedItems.filter(si => si.itemCode !== item.itemCode));
    } else {
      setSelectedItems([...selectedItems, { ...item, transferQuantity: 1 }]);
    }
  };

  const updateTransferQuantity = (itemCode, quantity) => {
    setSelectedItems(selectedItems.map(item =>
      item.itemCode === itemCode 
        ? { ...item, transferQuantity: Math.max(1, parseInt(quantity) || 1) }
        : item
    ));
  };

  const handleTransfer = () => {
    if (!sourceBranch || !targetBranch) {
      setError("Please select both source and target branches");
      return;
    }
    if (sourceBranch === targetBranch) {
      setError("Source and target branches cannot be the same");
      return;
    }
    if (selectedItems.length === 0) {
      setError("Please select at least one item to transfer");
      return;
    }
    setShowConfirmation(true);
  };

  const confirmTransfer = async () => {
    try {
      // Create transfer record (this would call your backend API)
      const transferData = {
        transferSrc: sourceBranch,
        transferDest: targetBranch,
        transferAuth: "ADMIN001", // You might get this from user session
        transferItems: selectedItems.map(item => ({
          itemCode: item.itemCode,
          itemDesc: item.itemDesc,
          quantity: item.transferQuantity
        }))
      };

      console.log("Transfer would be created:", transferData);
      
      setShowConfirmation(false);
      setShowSuccess(true);
      
      // Reset form
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedItems([]);
        setSourceBranch("");
        setTargetBranch("");
        setSearchTerm("");
      }, 3000);

    } catch (err) {
      setError("Error creating transfer");
      setShowConfirmation(false);
    }
  };

  const getSourceBranchName = () => {
    const branch = branches.find(b => b.branchID === sourceBranch);
    return branch ? branch.branchName : sourceBranch;
  };

  const getTargetBranchName = () => {
    const branch = branches.find(b => b.branchID === targetBranch);
    return branch ? branch.branchName : targetBranch;
  };

  return (
    <div className="transfer-stock-container">
      <h1 className="page-title">Transfer Stock</h1>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
          <button onClick={() => setError("")} className="close-error">×</button>
        </div>
      )}

      {/* Success Message */}
      {showSuccess && (
        <div className="success-message">
          <span className="success-icon">✅</span>
          Transfer completed successfully! {selectedItems.length} items transferred from {getSourceBranchName()} to {getTargetBranchName()}.
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="modal-overlay">
          <div className="confirmation-modal">
            <h3>Confirm Transfer</h3>
            <div className="transfer-summary">
              <p><strong>From:</strong> {getSourceBranchName()}</p>
              <p><strong>To:</strong> {getTargetBranchName()}</p>
              <p><strong>Items:</strong></p>
              <ul>
                {selectedItems.map(item => (
                  <li key={item.itemCode}>
                    {item.itemCode} - {item.itemDesc} (Qty: {item.transferQuantity})
                  </li>
                ))}
              </ul>
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowConfirmation(false)} className="cancel-button">
                Cancel
              </button>
              <button onClick={confirmTransfer} className="confirm-button">
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="transfer-content">
        {/* Source Branch Section */}
        <div className="branch-section">
          <h2 className="section-title">Source Branch</h2>
          <div className="branch-card">
            <select
              value={sourceBranch}
              onChange={(e) => setSourceBranch(e.target.value)}
              className="branch-select"
            >
              <option value="">Select Source Branch</option>
              {branches.map(branch => (
                <option key={branch.branchID} value={branch.branchID}>
                  {branch.branchName} ({branch.branchID})
                </option>
              ))}
            </select>

            {sourceBranch && (
              <div className="items-section">
                <div className="search-bar">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search items..."
                    className="search-input"
                  />
                </div>

                <div className="items-list">
                  {loading ? (
                    <div className="loading">Loading items...</div>
                  ) : filteredItems.length > 0 ? (
                    filteredItems.map(item => {
                      const isSelected = selectedItems.find(si => si.itemCode === item.itemCode);
                      return (
                        <div key={item.itemCode} className={`item-card ${isSelected ? 'selected' : ''}`}>
                          <div className="item-info">
                            <div className="item-header">
                              <span className="item-code">{item.itemCode}</span>
                              <span className={`item-class ${item.itemClass}`}>{item.itemClass}</span>
                            </div>
                            <p className="item-description">{item.itemDesc}</p>
                            <div className="item-details">
                              <span>Cost: ${(parseFloat(item.itemCost) || 0).toFixed(2)}</span>
                              <span>Location: {item.itemLocation}</span>
                            </div>
                          </div>
                          <div className="item-actions">
                            <button
                              onClick={() => handleItemSelect(item)}
                              className={`select-button ${isSelected ? 'selected' : ''}`}
                            >
                              {isSelected ? 'Remove' : 'Select'}
                            </button>
                            {isSelected && (
                              <div className="quantity-control">
                                <label>Qty:</label>
                                <input
                                  type="number"
                                  min="1"
                                  value={isSelected.transferQuantity}
                                  onChange={(e) => updateTransferQuantity(item.itemCode, e.target.value)}
                                  className="quantity-input"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="no-items">No items found in this branch</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Target Branch Section */}
        <div className="branch-section">
          <h2 className="section-title">Target Branch</h2>
          <div className="branch-card">
            <select
              value={targetBranch}
              onChange={(e) => setTargetBranch(e.target.value)}
              className="branch-select"
            >
              <option value="">Select Target Branch</option>
              {branches.filter(branch => branch.branchID !== sourceBranch).map(branch => (
                <option key={branch.branchID} value={branch.branchID}>
                  {branch.branchName} ({branch.branchID})
                </option>
              ))}
            </select>

            {targetBranch && selectedItems.length > 0 && (
              <div className="transfer-summary-section">
                <h3>Items to Transfer</h3>
                <div className="selected-items">
                  {selectedItems.map(item => (
                    <div key={item.itemCode} className="summary-item">
                      <span>{item.itemCode} - {item.itemDesc}</span>
                      <span>Qty: {item.transferQuantity}</span>
                    </div>
                  ))}
                </div>
                <button onClick={handleTransfer} className="transfer-button">
                  Create Transfer
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TransferStock;