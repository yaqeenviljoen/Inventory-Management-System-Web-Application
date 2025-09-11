import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white shadow-md flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-8 text-center">BabyBargains</h2>
      <nav className="flex flex-col gap-4">
        <Link className="p-2 rounded hover:bg-blue-100" to="/dashboard">Dashboard</Link>
        <Link className="p-2 rounded hover:bg-blue-100" to="/products">Products</Link>
        <Link className="p-2 rounded hover:bg-blue-100" to="/orders">Orders</Link>
      </nav>
    </div>
  );
}
