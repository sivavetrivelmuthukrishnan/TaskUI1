import React from "react";
import "./ProfitCard.css";

export default function ProfitCard() {
  return (
    <div className="card">

      <div className="card-header">
        <div className="title">
          <div className="icon-box">💰</div>
          <h3>Profit</h3>
        </div>
        <span className="dots">⋮</span>
      </div>


      <div className="illustration">
        <div className="box">
            <img src="https://tse2.mm.bing.net/th/id/OIP.KbvKVsVKFrS-qt6ckLw1UQHaE8?pid=Api&P=0&h=180"/>
        </div>
      </div>

      <p className="change">
        <span className="positive">+14%</span> Since last week
      </p>
      <h2 className="amount">$12,895.5</h2>
    </div>
  );
}
