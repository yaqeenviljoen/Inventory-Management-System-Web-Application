import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/PurchaseStock";
import StockTake from "./pages/StockTake";
import ViewStock from "./pages/ViewStock";
import TransferStock from "./pages/TransferStock";
import ReportDamaged from "./pages/ReportDamaged";
import Login from "./pages/Login"; 

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Login has no sidebar */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard + other pages with sidebar */}
        <Route
          path="/*"
          element={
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
          }
        />
      </Routes>
    </Router>
  );
}
