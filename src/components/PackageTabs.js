import React from "react";
import "./PackageTabs.css";
import SearchFilters from "../components/SearchFilters";
import RouteInfo from "./RouteInfo";
import FlightList from "./FlightList";

const PackageTabs = () => {
  return (
    <div className="packages-section">
      <div className="holidays-text">
        <button>Indian Holidays</button>
        <p>International Holidays</p>
      </div>
      <SearchFilters />
      <RouteInfo />
      <FlightList />
    </div>
  );
};

export default PackageTabs;
