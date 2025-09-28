import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/PurchaseStock.css";

function PurchaseStock() {
  const [suppliers, setSuppliers] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [supplierCatalogue, setSupplierCatalogue] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/search/supplier", {});
      const allSuppliers = response.data || [];
      
      // Remove duplicates by supplierID
      const uniqueSuppliers = allSuppliers.filter((supplier, index, arr) => 
        arr.findIndex(s => s.supplierID === supplier.supplierID) === index
      );
      
      setSuppliers(uniqueSuppliers);
      setError(null);
    } catch (err) {
      setError("Error fetching suppliers");
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  const searchSuppliers = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/search/supplier", {
        supplierName: searchTerm
      });
      const allSuppliers = response.data || [];
      
      // Remove duplicates by supplierID
      const uniqueSuppliers = allSuppliers.filter((supplier, index, arr) => 
        arr.findIndex(s => s.supplierID === supplier.supplierID) === index
      );
      
      setSuppliers(uniqueSuppliers);
      setError(null);
    } catch (err) {
      setError("Error searching suppliers");
    } finally {
      setLoading(false);
    }
  };

  const selectSupplier = (supplier) => {
    setSelectedSupplier(supplier);
    setSupplierCatalogue(supplier.supplierCatalogue || []);
    setSelectedItems([]);
  };

  const toggleItemSelection = (item) => {
    const isSelected = selectedItems.find(si => si.itemCode === item.itemCode);
    if (isSelected) {
      setSelectedItems(selectedItems.filter(si => si.itemCode !== item.itemCode));
    } else {
      setSelectedItems([...selectedItems, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemCode, quantity) => {
    setSelectedItems(selectedItems.map(item => 
      item.itemCode === itemCode ? { ...item, quantity: Math.max(1, parseInt(quantity) || 1) } : item
    ));
  };

  const calculateTotal = () => {
    return selectedItems.reduce((total, item) => total + (item.itemCost * item.quantity), 0);
  };

  const createOrder = () => {
    if (selectedItems.length === 0) {
      setError("Please select at least one item");
      return;
    }
    
    const orderData = {
      supplierID: selectedSupplier.supplierID,
      items: selectedItems.map(item => ({
        itemCode: item.itemCode,
        itemDesc: item.itemDesc,
        itemCost: item.itemCost,
        quantity: item.quantity
      })),
      total: calculateTotal()
    };

    console.log("Order would be created:", orderData);
    alert(`Order created for ${selectedItems.length} items totaling $${calculateTotal().toFixed(2)}`);
    setSelectedItems([]);
  };

  const resetSearch = () => {
    setSearchTerm("");
    fetchSuppliers();
  };

  return (
    <div className="purchase-stock-container">
      <h1 className="page-title">Purchase Stock</h1>

      {/* Supplier Search Section */}
      <div className="search-section">
        <div className="search-card">
          <h2 className="section-title">Find Suppliers</h2>
          <div className="search-bar">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && searchSuppliers()}
              placeholder="Search suppliers by name..."
              className="search-input"
            />
            <button onClick={searchSuppliers} className="search-button" disabled={loading}>
              Search
            </button>
            <button onClick={resetSearch} className="reset-button">
              Show All
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      <div className="main-content">
        {/* Suppliers List */}
        <div className="suppliers-section">
          <h3 className="section-subtitle">Suppliers ({suppliers.length})</h3>
          
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner">Loading suppliers...</div>
            </div>
          ) : (
            <div className="suppliers-list">
              {suppliers.map((supplier, index) => (
                <div 
                  key={supplier.supplierID || index} 
                  className={`supplier-card ${selectedSupplier?.supplierID === supplier.supplierID ? 'selected' : ''}`}
                  onClick={() => selectSupplier(supplier)}
                >
                  <div className="supplier-header">
                    <h4 className="supplier-name">{supplier.supplierName}</h4>
                    <span className="supplier-id">{supplier.supplierID}</span>
                  </div>
                  <div className="supplier-details">
                    <div className="supplier-contact">
                      <span className="contact-label">Email:</span>
                      <span className="contact-value">{supplier.supplierContact}</span>
                    </div>
                    <div className="supplier-contact">
                      <span className="contact-label">Phone:</span>
                      <span className="contact-value">{supplier.supplierPhone}</span>
                    </div>
                    <div className="catalogue-info">
                      <span className="catalogue-count">
                        {supplier.supplierCatalogue?.length || 0} items available
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              
              {suppliers.length === 0 && !loading && (
                <div className="no-suppliers">
                  <span className="no-suppliers-icon">🏪</span>
                  <p>No suppliers found</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Supplier Catalogue */}
        {selectedSupplier && (
          <div className="catalogue-section">
            <div className="catalogue-header">
              <h3 className="section-subtitle">
                {selectedSupplier.supplierName} - Catalogue
              </h3>
              <div className="selected-summary">
                {selectedItems.length} items selected | Total: ${calculateTotal().toFixed(2)}
              </div>
            </div>

            <div className="catalogue-items">
              {supplierCatalogue.map((item, index) => {
                const isSelected = selectedItems.find(si => si.itemCode === item.itemCode);
                return (
                  <div key={item.itemCode || index} className="catalogue-item">
                    <div className="item-info">
                      <div className="item-header">
                        <h5 className="item-code">{item.itemCode}</h5>
                        <span className={`item-class-badge ${item.itemClass}`}>
                          {item.itemClass}
                        </span>
                      </div>
                      <p className="item-description">{item.itemDesc}</p>
                      <div className="item-cost">
                        Cost: <strong>${(parseFloat(item.itemCost) || 0).toFixed(2)}</strong>
                      </div>
                    </div>
                    
                    <div className="item-actions">
                      <button 
                        className={`select-button ${isSelected ? 'selected' : ''}`}
                        onClick={() => toggleItemSelection(item)}
                      >
                        {isSelected ? 'Remove' : 'Select'}
                      </button>
                      
                      {isSelected && (
                        <div className="quantity-control">
                          <label>Qty:</label>
                          <input
                            type="number"
                            min="1"
                            value={isSelected.quantity}
                            onChange={(e) => updateQuantity(item.itemCode, e.target.value)}
                            className="quantity-input"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              
              {supplierCatalogue.length === 0 && (
                <div className="no-catalogue">
                  <span className="no-catalogue-icon">📦</span>
                  <p>No items in catalogue</p>
                </div>
              )}
            </div>

            {/* Order Summary */}
            {selectedItems.length > 0 && (
              <div className="order-summary">
                <h4 className="summary-title">Order Summary</h4>
                <div className="summary-items">
                  {selectedItems.map((item) => (
                    <div key={item.itemCode} className="summary-item">
                      <span className="summary-item-name">
                        {item.itemCode} - {item.itemDesc}
                      </span>
                      <span className="summary-item-details">
                        {item.quantity} × ${item.itemCost.toFixed(2)} = ${(item.quantity * item.itemCost).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="summary-total">
                  <strong>Total: ${calculateTotal().toFixed(2)}</strong>
                </div>
                <button className="create-order-button" onClick={createOrder}>
                  Create Order
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default PurchaseStock;