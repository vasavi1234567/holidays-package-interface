import React from "react";
import "./Sidebar.css";
import {
  FaAngleDown,
  FaAngleRight,
  FaCalculator,
  FaCloud,
  FaFileAlt,
  FaFileArchive,
  FaFileMedical,
  FaFilter,
  FaHeadphones,
  FaHome,
  FaHouseUser,
  FaMapMarked,
} from "react-icons/fa";
import {
  MdDashboardCustomize,
  MdLocalActivity,
  MdLocationOn,
  MdSettings,
  MdSettingsSystemDaydream,
} from "react-icons/md";

const Sidebar = () => {
  return (
    <div className="sidebar-section">
      <p>MENU</p>
      <div className="menu-section">
        <div className="menu-section-items">
          <FaHome />
          <p>Dashboard</p>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <FaFilter />
              <p>Leads</p>
            </div>
            <FaAngleDown className="leads-icon" />
          </div>
        </div>

        <div className="menu-section-items-nested">
          <div className="menu-section-items-filter">
            <div className="menu-section-items">
              <FaFilter />
              <p>Leads</p>
            </div>
            <p className="leads-num">30434</p>
          </div>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <MdLocationOn />
              <p>Itineraries</p>
            </div>
            <FaAngleRight className="itineraries-icon" />
          </div>
        </div>

        <div className="menu-section-items">
          <FaCloud />
          <p>Google Reviews</p>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <MdLocalActivity />
              <p>Vouchers</p>
            </div>
            <FaAngleRight className="icon" />
          </div>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <FaCalculator />
              <p>Accounts</p>
            </div>
            <FaAngleRight className="icon" />
          </div>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <FaFileMedical />
              <p>Reports</p>
            </div>
            <FaAngleRight className="reports-icon" />
          </div>
        </div>

        <div className="menu-section-items">
          <FaHeadphones />
          <p>Customer Support</p>
        </div>
      </div>

      <p>USER CONTROL</p>

      <div className="menu-section">
        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <MdSettings />
              <p>User Settings</p>
            </div>
            <FaAngleRight className="user-icon" />
          </div>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <MdSettingsSystemDaydream />
              <p>Master Settings</p>
            </div>
            <FaAngleRight className="master-icon" />
          </div>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <FaFileAlt />
              <p>HRM</p>
            </div>
            <FaAngleRight className="hrm-icon" />
          </div>
        </div>

        <div className="menu-section-items">
          <FaFileArchive />
          <p>Assets Management</p>
        </div>
      </div>

      <p>PARTICIPANTS</p>

      <div className="menu-section">
        <div className="menu-section-items">
          <MdDashboardCustomize />
          <p>Itinerary Customers</p>
        </div>

        <div className="menu-section-items">
          <FaHouseUser />
          <p>Partners</p>
        </div>

        <div className="menu-section-items">
          <div className="menu-section-items-in">
            <div className="menu-section-items">
              <FaMapMarked />
              <p>Suppliers</p>
            </div>
            <FaAngleRight className="suppliers-icon" />
          </div>
        </div>
      </div>

      <p>MISCELLANEOUS</p>
    </div>
  );
};

export default Sidebar;
