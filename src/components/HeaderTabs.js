import React from "react";
import "./HeaderTabs.css";
import { FaBars, FaFilter, FaAngleDown } from "react-icons/fa";
import { MdLocationOn, MdOutlineNotifications } from "react-icons/md";

const HeaderTabs = () => {
  return (
    <div className="header-section">
      <div className="header-left-section">
        <div>
          <h1 className="logo">
            go<span>g</span>a<span>g</span>a
          </h1>
        </div>
        <div className="header-bars">
          <FaBars className="header-bars-icon" />
          <p>|</p>
        </div>
      </div>
      <div className="header-right-section">
        <div>
          <img
            className="table-image"
            src="./assets/table.png"
            alt="header-icon"
          />
        </div>
        <div className="icons-container">
          <div className="filter-container">
            <div className="filter-icon">
              <FaFilter className="filter" />
            </div>
            <div className="filter-icon-top-count">
              <p>520</p>
            </div>
          </div>

          <div>
            <div className="location-icon">
              <MdLocationOn />
            </div>
            <div className="location-icon-top-count">
              <p>1</p>
            </div>
          </div>

          <div>
            <div className="notifications-icon">
              <MdOutlineNotifications />
            </div>
            <div className="notifications-icon-top-count">
              <p>15</p>
            </div>
          </div>
        </div>
        <div className="profile-container">
          <img
            className="profile-image"
            src="./assets/profile.jpg"
            alt="profile-image"
          />
          <p>Girish Kumar</p>
          <FaAngleDown className="icon" />
        </div>
      </div>
    </div>
  );
};

export default HeaderTabs;
