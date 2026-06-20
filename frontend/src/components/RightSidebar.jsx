import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import SuggestedUsers from "./SuggestedUsers.jsx";

const RightSidebar = () => {
  const { user } = useSelector((store) => store.auth);
  return (
    <div className="w-72 shrink-0 mt-2 hidden lg:block">
      <div className="bg-white border border-[#E0DACB] rounded-xl p-4">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${user?._id}`}>
            <Avatar className="w-11 h-11">
              <AvatarImage src={user?.profilePicture} alt="profile" />
              <AvatarFallback className="bg-[#7F77DD] text-white">
                {user?.username?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          </Link>
          <div>
            <h1 className="font-semibold text-sm text-[#1A1815]">
              <Link to={`/profile/${user?._id}`}>{user?.username}</Link>
            </h1>
            <span className="text-[#8C8478] text-xs">
              {user?.bio || "Bio here..."}
            </span>
          </div>
        </div>
        <div className="border-t border-[#E0DACB] mt-4 pt-4">
          <SuggestedUsers />
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;