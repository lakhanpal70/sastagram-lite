import React from "react";
import { Outlet } from "react-router-dom";
import LeftSidebar from "./LeftSidebar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#FBF8F3]">
      <LeftSidebar />
      <div className="ml-60">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;