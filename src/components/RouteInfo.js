import React from "react";
import "./RouteInfo.css";
import { MdSwapHoriz } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";

const RouteInfo = () => {
  return (
    <div className="route-section">
      <div className="route-details">
        <div className="route-and-time">
          <div className="location">
            <p>From</p>
            <p style={{ textAlign: "start" }}>
              Rajiv Gandhi International Airport (HYD), Hyderabad, India
            </p>
          </div>
          <div className="location">
            <p style={{ textAlign: "start" }}>Departure Date</p>
            <p style={{ textAlign: "start" }}>Tue, Mar 12, 2025</p>
          </div>
        </div>

        <div className="route-and-time" style={{ margin: "5px" }}>
          <MdSwapHoriz />
        </div>

        <div className="route-and-time">
          <div className="location">
            <p>To</p>
            <p style={{ textAlign: "start" }}>
              Mopa Airport India (GOX), Goa, India
            </p>
          </div>
          <div className="location">
            <p style={{ textAlign: "start" }}>Return Date</p>
            <p style={{ textAlign: "start" }}>Sun, Mar 17, 2025</p>
          </div>
        </div>
      </div>

      <div className="cost">
        <div>
          <p style={{ textAlign: "start" }}>Departure . Air India</p>
          <div className="time-cost">
            <h3>
              11:30 <FaArrowRight /> 18:55
            </h3>
            <h3>Rs 105,300.00</h3>
          </div>
        </div>

        <div className="return">
          <p style={{ textAlign: "start" }}>Return . Air India</p>
          <div className="time-cost">
            <h3>
              00:50 <FaArrowRight /> 01:55
            </h3>
            <h3>Rs 105,300.00</h3>
          </div>
        </div>

        <div>
          <p style={{ textAlign: "end" }}>for 2 adult, 2 children</p>
          <div className="time-cost">
            <p style={{ marginRight: "5px" }}>Total Round fare</p>
            <h3>Rs 210,600.00</h3>
          </div>
        </div>
      </div>

      <div className="outbound-container">
        <div className="outbound">
          <div>Outbound: Hyderabad(Hyd) </div>
          <div className="outbound-item">
            <p>Departure</p>
            <p>Duration</p>
            <p>Arrival</p>
          </div>
        </div>
        <div className="outbound">
          <div>Outbound: Hyderabad(Hyd) </div>
          <div className="outbound-item">
            <p>Departure</p>
            <p>Duration</p>
            <p>Arrival</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteInfo;
