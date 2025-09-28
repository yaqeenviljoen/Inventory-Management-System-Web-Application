import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import EmployeeSearch from "./components/EmployeeSearch";
import Products from "./components/Products";
import ViewItems from "./components/ViewItems";
import PurchaseStock from "./components/PurchaseStock";
import TransferStock from "./components/TransferStock";
import ReportDamaged from "./components/ReportDamaged";
import StockTake from "./components/StockTake";
import "./styles/App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />;
      case "employees":
        return <EmployeeSearch />;
      case "products":
        return <Products />;
      case "viewitems":
        return <ViewItems />;
      case "purchasestock":
        return <PurchaseStock />;
      case "transferstock":
        return <TransferStock />;
      case "reportdamaged":
        return <ReportDamaged />;
      case "stocktake":
        return <StockTake />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <nav className="app-nav">
        <div className="nav-brand">
          <h1>BabyBargains IMS</h1>
        </div>
        <div className="nav-links">
          <button
            className={`nav-link ${currentPage === "dashboard" ? "active" : ""}`}
            onClick={() => setCurrentPage("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`nav-link ${currentPage === "employees" ? "active" : ""}`}
            onClick={() => setCurrentPage("employees")}
          >
            Employees
          </button>
          <button
            className={`nav-link ${currentPage === "products" ? "active" : ""}`}
            onClick={() => setCurrentPage("products")}
          >
            Products
          </button>
          <button
            className={`nav-link ${currentPage === "viewitems" ? "active" : ""}`}
            onClick={() => setCurrentPage("viewitems")}
          >
            View Items
          </button>
          <button
            className={`nav-link ${currentPage === "purchasestock" ? "active" : ""}`}
            onClick={() => setCurrentPage("purchasestock")}
          >
            Purchase Stock
          </button>
          <button
            className={`nav-link ${currentPage === "transferstock" ? "active" : ""}`}
            onClick={() => setCurrentPage("transferstock")}
          >
            Transfer Stock
          </button>
          <button
            className={`nav-link ${currentPage === "reportdamaged" ? "active" : ""}`}
            onClick={() => setCurrentPage("reportdamaged")}
          >
            Report Damaged
          </button>
          <button
            className={`nav-link ${currentPage === "stocktake" ? "active" : ""}`}
            onClick={() => setCurrentPage("stocktake")}
          >
            Stock Take
          </button>
        </div>
      </nav>
      
      <main className="app-main">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;