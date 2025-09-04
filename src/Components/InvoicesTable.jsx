import React from "react";
import "./InvoicesTable.css";

const invoices = [
  {
    id: 1,
    name: "Arlene McCoy",
    date: "31 Aug 2023",
    amount: "$3 230.2",
    productId: "001423",
    status: "Paid",
    avatar: "https://i.pravatar.cc/40?img=1",
  },
  {
    id: 2,
    name: "Jacob Jones",
    date: "30 Aug 2023",
    amount: "$6 630.5",
    productId: "004533",
    status: "Unpaid",
    avatar: "https://i.pravatar.cc/40?img=2",
  },
  {
    id: 3,
    name: "Marvin Butcher",
    date: "30 Aug 2023",
    amount: "$4 230.0",
    productId: "001784",
    status: "Paid",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
  {
    id: 4,
    name: "Ralph Edwards",
    date: "29 Aug 2023",
    amount: "$3 082.2",
    productId: "001515",
    status: "Paid",
    avatar: "https://i.pravatar.cc/40?img=4",
  },
];

export default function InvoicesTable() {
  return (
    <div className="invoice-card">
      <div className="invoice-header">
        <h3>Invoices</h3>
        <span className="invoice-subtitle">3,251 invoices</span>
        <span className="invoice-report">📊 Report</span>
      </div>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>Customer name</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Product ID</th>
            <th>Status</th>
            <th>Option</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td className="customer-cell">
                <img src={inv.avatar} alt={inv.name} className="avatar" />
                {inv.name}
              </td>
              <td>{inv.date}</td>
              <td>{inv.amount}</td>
              <td>{inv.productId}</td>
              <td>
                <span
                  className={`status ${inv.status === "Paid" ? "paid" : "unpaid"}`}
                >
                  {inv.status}
                </span>
              </td>
              <td className="more">More</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
