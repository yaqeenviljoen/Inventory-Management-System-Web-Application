import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="p-4 flex-1">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p>Welcome to BabyBargains IMS!</p>
        </main>
      </div>
    </div>
  );
}
