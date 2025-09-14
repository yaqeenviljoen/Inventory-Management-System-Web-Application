import React from "react";
import Card from "../components/Card";
import "../styles/Dashboard.css";
import { LockClosedIcon, UserIcon } from "@heroicons/react/24/solid";

export default function Dashboard() {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="header-icons">
          <LockClosedIcon className="icon lock" />
          <UserIcon className="icon user" />
        </div>
      </div>

      {/* Cards */}
      <div className="card-container">
        <Card title="Total Products">
          <p className="card-number blue">120</p>
        </Card>

        <Card title="Orders Today">
          <p className="card-number green">35</p>
        </Card>

        <Card title="Stock Alerts">
          <p className="card-number red">5</p>
        </Card>
      </div>
    </div>
  );
}
