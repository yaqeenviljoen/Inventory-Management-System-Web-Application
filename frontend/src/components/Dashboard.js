import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Dashboard.css";

function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({
    totalItems: 0,
    totalSuppliers: 0,
    totalEmployees: 0,
    totalValue: 0,
    expiredItems: 0,
    damagedItems: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentItems, setRecentItems] = useState([]);

  useEffect(() => {
    fetchDashboardData();
    
    // Listen for changes from all components
    const handleStatsChange = () => {
      console.log("Dashboard: Stats change detected, refreshing data...");
      fetchDashboardData();
    };
    
    // Add listeners for all possible inventory changes
    window.addEventListener('inventoryChanged', handleStatsChange);
    window.addEventListener('damagedStatsChanged', handleStatsChange);
    window.addEventListener('stockTakeStatsChanged', handleStatsChange);
    
    return () => {
      window.removeEventListener('inventoryChanged', handleStatsChange);
      window.removeEventListener('damagedStatsChanged', handleStatsChange);
      window.removeEventListener('stockTakeStatsChanged', handleStatsChange);
    };
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      console.log("Dashboard: Fetching fresh data...");
      
      // Fetch items
      const itemsResponse = await axios.get("http://localhost:8000/search/item");
      const allItems = itemsResponse.data || [];
      
      // Remove duplicates by itemCode
      const items = allItems.filter((item, index, arr) => 
        arr.findIndex(i => i.itemCode === item.itemCode) === index
      );

      // Fetch suppliers
      const suppliersResponse = await axios.post("http://localhost:8000/search/supplier", {});
      const allSuppliers = suppliersResponse.data || [];
      
      // Remove duplicates by supplierID
      const suppliers = allSuppliers.filter((supplier, index, arr) => 
        arr.findIndex(s => s.supplierID === supplier.supplierID) === index
      );

      // Fetch employees
      const employeesResponse = await axios.get("http://localhost:8000/search/employee");
      const allEmployees = employeesResponse.data || [];
      
      // Remove duplicates by emplID
      const employees = allEmployees.filter((employee, index, arr) => 
        arr.findIndex(e => e.emplID === employee.emplID) === index
      );

      // Calculate statistics with proper counting
      const totalValue = items.reduce((sum, item) => sum + (parseFloat(item.itemSell) || 0), 0);
      const expiredItems = items.filter(item => item.expired === true).length;
      const damagedItems = items.filter(item => item.damaged === true).length;

      const newStats = {
        totalItems: items.length,
        totalSuppliers: suppliers.length,
        totalEmployees: employees.length,
        totalValue: totalValue,
        expiredItems: expiredItems,
        damagedItems: damagedItems
      };

      console.log("Dashboard: Updated stats:", newStats);
      setStats(newStats);

      // Get recent items (last 5)
      setRecentItems(items.slice(0, 5));

    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const dashboardCards = [
    {
      title: "Employee Management",
      description: "Search and manage employee records",
      icon: "👥",
      color: "blue",
      action: () => onNavigate("employees")
    },
    {
      title: "Products Management",
      description: "Add, edit, and delete product items",
      icon: "📦",
      color: "green",
      action: () => onNavigate("products")
    },
    {
      title: "View Items",
      description: "Browse and filter all inventory items",
      icon: "👁️",
      color: "purple",
      action: () => onNavigate("viewitems")
    },
    {
      title: "Purchase Stock",
      description: "Order new stock from suppliers",
      icon: "🛒",
      color: "orange",
      action: () => onNavigate("purchasestock")
    },
    {
      title: "Transfer Stock",
      description: "Transfer items between branches",
      icon: "🔄",
      color: "teal",
      action: () => onNavigate("transferstock")
    },
    {
      title: "Report Damaged",
      description: "Mark items as damaged or good",
      icon: "⚠️",
      color: "red",
      action: () => onNavigate("reportdamaged")
    },
    {
      title: "Stock Take",
      description: "Conduct inventory count and update quantities",
      icon: "📋",
      color: "indigo",
      action: () => onNavigate("stocktake")
    }
  ];

  const quickStats = [
    { label: "Total Items", value: stats.totalItems, icon: "📦", color: "blue" },
    { label: "Suppliers", value: stats.totalSuppliers, icon: "🏪", color: "green" },
    { label: "Employees", value: stats.totalEmployees, icon: "👥", color: "purple" },
    { label: "Inventory Value", value: `$${stats.totalValue.toFixed(2)}`, icon: "💰", color: "yellow" },
    { label: "Expired Items", value: stats.expiredItems, icon: "⚠️", color: "red" },
    { label: "Damaged Items", value: stats.damagedItems, icon: "🔧", color: "orange" }
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Welcome to BabyBargains Inventory Management System</p>
        <button onClick={fetchDashboardData} className="refresh-button" disabled={loading}>
          {loading ? "Loading..." : "Refresh Data"}
        </button>
      </div>

      {/* Quick Stats */}
      <div className="stats-section">
        <h2 className="section-title">Quick Stats</h2>
        <div className="stats-grid">
          {quickStats.map((stat, index) => (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-info">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navigation Cards */}
      <div className="navigation-section">
        <h2 className="section-title">Navigation</h2>
        <div className="cards-grid">
          {dashboardCards.map((card, index) => (
            <div key={index} className={`nav-card ${card.color}`} onClick={card.action}>
              <div className="card-icon">{card.icon}</div>
              <div className="card-content">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
              </div>
              <div className="card-arrow">→</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Items */}
      <div className="recent-section">
        <h2 className="section-title">Recent Items</h2>
        <div className="recent-items-container">
          {loading ? (
            <div className="loading-state">Loading recent items...</div>
          ) : recentItems.length > 0 ? (
            <div className="recent-items-grid">
              {recentItems.map((item, index) => (
                <div key={index} className="recent-item-card">
                  <div className="item-header">
                    <span className="item-code">{item.itemCode}</span>
                    <span className={`item-class-badge ${item.itemClass}`}>
                      {item.itemClass}
                    </span>
                  </div>
                  <div className="item-description">{item.itemDesc}</div>
                  <div className="item-details">
                    <span className="item-price">${(parseFloat(item.itemSell) || 0).toFixed(2)}</span>
                    <span className="item-location">{item.itemLocation}</span>
                  </div>
                  {(item.expired || item.damaged) && (
                    <div className="item-warnings">
                      {item.expired && <span className="warning expired">Expired</span>}
                      {item.damaged && <span className="warning damaged">Damaged</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="no-items">No items found</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;