import React, { useState } from "react";
import EmployeeSearch from "./components/EmployeeSearch";
import Products from "./components/Products";
import ViewItems from "./components/ViewItems";
import PurchaseStock from "./components/PurchaseStock";
import "./styles/App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("employees");

  const renderPage = () => {
    switch (currentPage) {
      case "employees":
        return <EmployeeSearch />;
      case "products":
        return <Products />;
      case "viewitems":
        return <ViewItems />;
      case "purchasestock":
        return <PurchaseStock />;
      default:
        return <EmployeeSearch />;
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
        </div>
      </nav>
      
      <main className="app-main">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;