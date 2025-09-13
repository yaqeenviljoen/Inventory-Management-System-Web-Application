import React from "react";
import Card from "../components/Card";
import "../styles/Dashboard.css";
import { LockClosedIcon, UserIcon } from "@heroicons/react/24/solid";

export default function Dashboard() {
  return (
    <div className="dashboard p-6">
      {/* Header with icons */}
      <div className="dashboard-header flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex space-x-4">
          <LockClosedIcon className="h-6 w-6 text-blue-500 cursor-pointer" />
          <UserIcon className="h-6 w-6 text-green-500 cursor-pointer" />
        </div>
      </div>

      {/* Cards */}
      <div className="card-container grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Total Products">
          <p className="text-2xl font-bold text-blue-600">120</p>
        </Card>

        <Card title="Orders Today">
          <p className="text-2xl font-bold text-green-600">35</p>
        </Card>

        <Card title="Stock Alerts">
          <p className="text-2xl font-bold text-red-600">5</p>
        </Card>
      </div>
    </div>
  );
}
