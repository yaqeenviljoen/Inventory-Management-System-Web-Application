import React from "react";
import Card from "../components/Card";
import "../styles/Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="card-container">
        <Card title="Total Products">
          <p className="text-2xl font-bold text-blue-600">120</p>
        </Card>
        <br/>
        <Card title="Orders Today">
          <p className="text-2xl font-bold text-green-600">35</p>
        </Card>
        <br/>
        <Card title="Stock Alerts">
          <p className="text-2xl font-bold text-red-600">5</p>
        </Card>
        <br/>
      </div>
    </div>
  );
}
