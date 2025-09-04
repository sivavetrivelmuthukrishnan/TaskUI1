import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function AnalyticalChart() {
  const data = {
    labels: Array.from({ length: 30 }, (_, i) => i + 5), // days 1-30
    datasets: [
      {
        label: "AI Analytics",
        data: [5000, 15000, 45000, 20000, 35000, 30000, 40000], // sample values
        borderColor: "#9b8cff",
        backgroundColor: "rgba(155, 140, 255, 0.2)",
        borderWidth: 2,
        tension: 0.4, // smooth curve
        pointRadius: 5,
        pointBackgroundColor: "#fff",
        pointBorderColor: "#ff8c66",
        pointHoverRadius: 7,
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
        <h3>Analytical AI</h3>
        <span style={{ opacity: 0.7 }}>⋮</span>
      </div>
      <p style={{ fontSize: "13px", opacity: 0.7, marginBottom: "10px" }}>
        September 2023
      </p>
      <Line data={data} options={options} />
    </div>
  );
}

