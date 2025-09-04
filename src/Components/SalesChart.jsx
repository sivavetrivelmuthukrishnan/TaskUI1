import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function SalesChart() {
  const data = {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Earnings",
        data: [12000, 4000, 15000, 8000, 17000, 5000, 13000],
        backgroundColor: (ctx) => {
          const index = ctx.dataIndex;
          return index === 4 ? "#ff8c66" : "rgba(255,255,255,0.2)"; // Thu highlighted
        },
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#ccc" },
      },
      y: {
        grid: { color: "rgba(255,255,255,0.05)" },
        ticks: { color: "#ccc" },
      },
    },
  };

  return (
    <div
      style={{
        background: "#2a2a3c",
        borderRadius: "16px",
        padding: "20px",
        color: "#fff",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>Sales Report</h3>
        <span style={{ opacity: 0.7 }}>Week ⏷</span>
      </div>
      <div style={{ display: "flex", gap: "15px", marginBottom: "10px" }}>
        <p style={{ fontWeight: "bold", cursor: "pointer" }}>Earnings</p>
        <p style={{ opacity: 0.6, cursor: "pointer" }}>Payments</p>
      </div>
      <Bar data={data} options={options} />
    </div>
  );
}
