import React from "react";
import "./SearchFilters.css";
import { FaAngleDown, FaExclamationCircle, FaSearch } from "react-icons/fa";
import { MdOutlineStar } from "react-icons/md";

const SearchFilters = () => {
  return (
    <div className="searchfilter-section">
      <div className="package-flights">
        <p className="with-flights">Package with Flights</p>
        <p>Package without Flights</p>
      </div>

      <div className="destination-time-count">
        <div className="destination">
          <p>Destination</p>
          <p>City</p>
        </div>
        <div className="time">
          <p>Trip start date</p>
          <p className="bold-text">Tue, Mar 12</p>
        </div>
        <div className="passengers-count">
          <div className="count">
            <p>No.of Passengers</p>
            <p className="bold-text">2 Adults, 2 Children</p>
          </div>
          <FaAngleDown color="grey" />
        </div>
        <button className="search-button">
          <FaSearch />
        </button>
      </div>

      <div className="rating-and-food">
        <div className="hotel-standard-rating">
          <p>Hotel Standard</p>
          <div className="ratings">
            <div>
              <p>3</p>
              <MdOutlineStar />
            </div>
            <div>
              <p>4</p>
              <MdOutlineStar />
            </div>
            <div style={{ backgroundColor: "black", color: "#fff" }}>
              <p>5</p>
              <MdOutlineStar />
            </div>
          </div>
        </div>
        <div className="food">
          <div>
            <p>Add Lunch</p>
            <input type="checkbox" checked />
          </div>
          <div>
            <p>Add Dinner</p>
            <input type="checkbox" />
          </div>
          <FaExclamationCircle />
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
