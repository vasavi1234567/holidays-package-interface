import React from "react";
import "./FlightCard.css";

const FlightCard = () => {
  return (
    <div className="flight-section">
      <div className="flight">
        <div>
          <p>Air India Express</p>
          <p>IX 28879 TC</p>
        </div>
        <div>
          <p>12:05</p>
          <p>HYD</p>
        </div>
        <div>
          <p>13:30</p>
          <p>GOI</p>
        </div>
      </div>
      <hr />

      <div className="flight">
        <div>
          <input type="checkbox" checked />
          <p>RS 13,300.00</p>
        </div>
        <div>
          <input type="checkbox" />
          <p>RS 13,300.00</p>
        </div>
        <div>
          <input type="checkbox" />
          <p>RS 29,144.00</p>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;
