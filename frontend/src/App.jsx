import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import StockTake from "./pages/StockTake";
import ViewStock from "./pages/ViewStock";
import TransferStock from "./pages/TransferStock";
import ReportDamaged from "./pages/ReportDamaged";
import { LoginForm } from "./components/LoginForm"; // import your login form

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (credentials) => {
    console.log("User logged in:", credentials);
    setIsAuthenticated(true);
  };

  return (
    <Router>
      {!isAuthenticated ? (
        // Show login screen
        <LoginForm onLogin={handleLogin} />
      ) : (
        // Show main app once logged in
        <div className="flex min-h-screen bg-gray-100">
          <Sidebar />
          <main className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/stock-take" element={<StockTake />} />
              <Route path="/view-stock" element={<ViewStock />} />
              <Route path="/transfer-stock" element={<TransferStock />} />
              <Route path="/report-damaged" element={<ReportDamaged />} />
            </Routes>
          </main>
        </div>
      )}
    </Router>
  );
}
