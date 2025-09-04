import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ActivityChart() {
  const data = {
    labels: ["Transactions", "Sales", "Payouts", "Reports"],
    datasets: [
      {
        data: [452, 715, 412, 128],
        backgroundColor: ["#6c63ff", "#66d9a3", "#ff8c66", "#ffb366"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "75%", // donut thickness
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
  };

  return (
    <div
      style={{
        background: "#2a2a3c",
        borderRadius: "16px",
        padding: "20px",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>Activity</h3>
        <span style={{ opacity: 0.7 }}>⋮</span>
      </div>

      {/* Chart with center text */}
      <div style={{ position: "relative", width: "200px", margin: "auto" }}>
        <Doughnut data={data} options={options} />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          +13%
          <p style={{ fontSize: "12px", opacity: 0.7, margin: 0 }}>
            Since last week
          </p>
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          marginTop: "15px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
          textAlign: "left",
        }}
      >
        <p style={{ color: "#6c63ff", fontSize: "13px" }}>
          ● Transactions <span style={{ color: "#fff" }}>452</span>
        </p>
        <p style={{ color: "#ff8c66", fontSize: "13px" }}>
          ● Payouts <span style={{ color: "#fff" }}>412</span>
        </p>
        <p style={{ color: "#66d9a3", fontSize: "13px" }}>
          ● Sales <span style={{ color: "#fff" }}>715</span>
        </p>
        <p style={{ color: "#ffb366", fontSize: "13px" }}>
          ● Reports <span style={{ color: "#fff" }}>128</span>
        </p>
      </div>
    </div>
  );
}

