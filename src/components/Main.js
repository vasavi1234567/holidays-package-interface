import React from "react";
import "./Main.css";
import Sidebar from "./Sidebar";
import PackageTabs from "./PackageTabs";

const Main = () => {
  return (
    <div className="main-section">
      <Sidebar />
      <PackageTabs />
    </div>
  );
};

export default Main;
