import React, { useState } from "react";
import "./DashboardLayout.css";

import ProfitCard from "./Components/ProfitCard";
import ActivityChart from "./Components/ActivityChart";
import SalesChart from "./Components/SalesChart";
import AnalyticalChart from "./Components/AnalyticalChart";
import InvoicesTable from "./Components/InvoicesTable";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard">
     
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2 className="logo">SPECTRA</h2>
        <ul className="menu">
          <li className="active">🏠 Dashboard</li>
          <li>📊 Analytics</li>
          <li>👥 Contacts</li>
          <li>✉️ Mail</li>
          <li>📅 Calendar</li>
          <li>⚙️ Settings</li>
        </ul>
        <div className="logout">🚪 Log out</div>
      </aside>

    
      <div className="main">
       
        <header className="header">
       
          <button
            className="hamburger"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <h2>Overview</h2>
          <input type="text" placeholder="Search here..." />
          <div className="header-right">
            <span className="icon">🔔</span>
            <span className="icon">💬</span>
            <div className="avatar">👤</div>
          </div>
        </header>

       
        <div className="content">
          <div className="grid">
            <ProfitCard />
            <SalesChart />
            <AnalyticalChart />
            <InvoicesTable />
            <ActivityChart />
            
          </div>
        </div>
      </div>
    </div>
  );
}
