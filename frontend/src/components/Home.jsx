import React from "react";
import Feed from "./Feed";
import { Outlet } from "react-router-dom";
import RightSidebar from "./RightSidebar";
import useGetAllPost from "@/hooks/useGetAllPost";
import useGetSuggestedUsers from "@/hooks/useGetSuggestedUsers";

const Home = () => {
  useGetAllPost();
  useGetSuggestedUsers();
  return (
    <div className="flex justify-center gap-8 px-6 py-8 max-w-6xl mx-auto">
      <div className="flex-grow max-w-xl">
        <Feed />
        <Outlet />
      </div>
      <RightSidebar />
    </div>
  );
};
export default Home;