import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import useGetAllMessage from "@/hooks/useGetAllMessage";
import useGetRTM from "@/hooks/useGetRTM";

const Messages = ({ selectedUser }) => {
  useGetRTM();
  useGetAllMessage();
  const { messages } = useSelector((store) => store.chat);
  const { user } = useSelector((store) => store.auth);
  return (
    <div className="overflow-y-auto flex-1 p-4 bg-[#FBF8F3]">
      <div className="flex justify-center">
        <div className="flex flex-col items-center justify-center py-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={selectedUser?.profilePicture} alt="profile" />
            <AvatarFallback className="bg-[#7F77DD] text-white text-xl">
              {selectedUser?.username?.[0]?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium text-[#1A1815] mt-2">
            {selectedUser?.username}
          </span>
          <Link to={`/profile/${selectedUser?._id}`}>
            <Button
              className="h-8 my-2 bg-white border border-[#E0DACB] text-[#1A1815] hover:bg-[#F0EAE0]"
              variant="secondary"
            >
              View profile
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {messages &&
          messages.map((msg) => {
            const isOwnMessage = msg.senderId === user?._id;
            return (
              <div
                key={msg._id}
                className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-2xl max-w-xs break-words text-sm ${
                    isOwnMessage
                      ? "bg-[#E8542E] text-white rounded-br-sm"
                      : "bg-white border border-[#E0DACB] text-[#1A1815] rounded-bl-sm"
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Messages;