import {
  Heart,
  Home,
  LogOut,
  MessageCircle,
  PlusSquare,
  Search,
  TrendingUp,
} from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { toast } from "sonner";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";
import CreatePost from "./CreatePost";
import { setPosts, setSelectedPost } from "@/redux/postSlice";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const LeftSidebar = () => {
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  const { likeNotification } = useSelector(
    (store) => store.realTimeNotification
  );
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/v1/user/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setAuthUser(null));
        dispatch(setSelectedPost(null));
        dispatch(setPosts([]));
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed. Please try again.");
    }
  };

  const sidebarHandler = (textType) => {
    if (textType === "Logout") {
      logoutHandler();
    } else if (textType === "Create") {
      setOpen(true);
    } else if (textType === "Profile") {
      navigate(`/profile/${user?._id}`);
    } else if (textType === "Home") {
      navigate("/");
    } else if (textType === "Messages") {
      navigate("/chat");
    }
  };

  const sidebarItems = [
    { icon: <Home size={20} />, text: "Home" },
    { icon: <Search size={20} />, text: "Search" },
    { icon: <TrendingUp size={20} />, text: "Explore" },
    { icon: <MessageCircle size={20} />, text: "Messages" },
    { icon: <Heart size={20} />, text: "Notifications" },
    { icon: <PlusSquare size={20} />, text: "Create" },
    {
      icon: (
        <Avatar className="w-6 h-6">
          <AvatarImage src={user?.profilePicture} alt="profile" />
          <AvatarFallback className="bg-[#7F77DD] text-white text-xs">
            {user?.username?.[0]?.toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>
      ),
      text: "Profile",
    },
    { icon: <LogOut size={20} />, text: "Logout" },
  ];

  return (
    <div className="fixed top-0 z-10 left-0 px-3 border-r border-[#E0DACB] w-60 h-screen bg-[#FBF8F3] flex flex-col">
      <h1 className="font-serif font-bold text-xl text-[#2E1F47] my-8 pl-3 tracking-tight">
        Sastagram
      </h1>

      <div className="flex flex-col gap-1">
        {sidebarItems.map((item, index) => {
          const isLogout = item.text === "Logout";
          return (
            <div
              onClick={() => sidebarHandler(item.text)}
              key={index}
              className={`flex items-center gap-3 relative cursor-pointer rounded-lg px-3 py-2.5 transition-colors ${
                isLogout
                  ? "text-[#D4537E] hover:bg-[#FBEAF0]"
                  : "text-[#1A1815] hover:bg-[#F0EAE0]"
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.text}</span>
              {item.text === "Notifications" &&
                likeNotification.length > 0 && (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        size="icon"
                        className="rounded-full h-5 w-5 bg-[#E8542E] hover:bg-[#cf4825] text-white text-xs absolute bottom-6 left-6"
                      >
                        {likeNotification.length}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="bg-white border-[#E0DACB]">
                      <div>
                        {likeNotification.length === 0 ? (
                          <p className="text-sm text-[#8C8478]">No new notification</p>
                        ) : (
                          likeNotification.map((notification) => {
                            return (
                              <div
                                key={notification.userId}
                                className="flex items-center gap-2 my-2"
                              >
                                <Avatar>
                                  <AvatarImage
                                    src={notification.userDetails?.profilePicture}
                                  />
                                  <AvatarFallback className="bg-[#7F77DD] text-white text-xs">
                                    {notification.userDetails?.username?.[0]?.toUpperCase() || "U"}
                                  </AvatarFallback>
                                </Avatar>
                                <p className="text-sm text-[#1A1815]">
                                  <span className="font-medium">
                                    {notification.userDetails?.username}
                                  </span>{" "}
                                  liked your post
                                </p>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </PopoverContent>
                  </Popover>
                )}
            </div>
          );
        })}
      </div>

      <CreatePost open={open} setOpen={setOpen} />
    </div>
  );
};

export default LeftSidebar;