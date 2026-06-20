import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { setSelectedUser } from "@/redux/authSlice";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { MessageCircleCode } from "lucide-react";
import Messages from "./Messages";
import axios from "axios";
import { toast } from "sonner";
import { setMessages } from "@/redux/chatSlice";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const ChatPage = () => {
  const [textMessage, setTextMessage] = useState("");
  const { user, suggestedUsers, selectedUser } = useSelector((store) => store.auth);
  const { onlineUsers, messages } = useSelector((store) => store.chat);
  const dispatch = useDispatch();

  const sendMessageHandler = async (receiverId) => {
    if (!textMessage.trim()) return;
    try {
      const res = await axios.post(
        `${API_URL}/api/v1/message/send/${receiverId}`,
        { textMessage },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        dispatch(setMessages([...messages, res.data.newMessage]));
        setTextMessage("");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Could not send message.");
    }
  };

  useEffect(() => {
    return () => {
      dispatch(setSelectedUser(null));
    };
  }, []);

  return (
    <div className="flex h-screen bg-[#FBF8F3]">
      <section className="w-full md:w-80 shrink-0 my-8 border-r border-[#E0DACB]">
        <h1 className="font-serif font-semibold mb-4 px-4 text-xl text-[#1A1815]">
          {user?.username}
        </h1>
        <hr className="mb-2 border-[#E0DACB]" />
        <div className="overflow-y-auto h-[80vh]">
          {suggestedUsers.map((suggestedUser) => {
            const isOnline = onlineUsers.includes(suggestedUser?._id);
            return (
              <div
                key={suggestedUser?._id}
                onClick={() => dispatch(setSelectedUser(suggestedUser))}
                className="flex gap-3 items-center p-3 hover:bg-[#F0EAE0] cursor-pointer rounded-lg mx-2"
              >
                <Avatar className="w-12 h-12">
                  <AvatarImage src={suggestedUser?.profilePicture} />
                  <AvatarFallback className="bg-[#7F77DD] text-white">
                    {suggestedUser?.username?.[0]?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-medium text-sm text-[#1A1815]">
                    {suggestedUser?.username}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      isOnline ? "text-[#3B6D11]" : "text-[#8C8478]"
                    }`}
                  >
                    {isOnline ? "online" : "offline"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {selectedUser ? (
        <section className="flex-1 flex flex-col h-full">
          <div className="flex gap-3 items-center px-4 py-3 border-b border-[#E0DACB] sticky top-0 bg-[#FBF8F3] z-10">
            <Avatar>
              <AvatarImage src={selectedUser?.profilePicture} alt="profile" />
              <AvatarFallback className="bg-[#7F77DD] text-white">
                {selectedUser?.username?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-[#1A1815]">{selectedUser?.username}</span>
          </div>
          <Messages selectedUser={selectedUser} />
          <div className="flex items-center p-4 border-t border-[#E0DACB] bg-[#FBF8F3]">
            <Input
              value={textMessage}
              onChange={(e) => setTextMessage(e.target.value)}
              type="text"
              className="flex-1 mr-2 bg-white border-[#E0DACB] focus-visible:ring-[#E8542E] focus-visible:ring-offset-0"
              placeholder="Message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessageHandler(selectedUser?._id)}
            />
            <Button
              onClick={() => sendMessageHandler(selectedUser?._id)}
              className="bg-[#E8542E] hover:bg-[#cf4825] text-white"
            >
              Send
            </Button>
          </div>
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center mx-auto">
          <MessageCircleCode className="w-28 h-28 my-4 text-[#7F77DD]" />
          <h1 className="font-serif font-medium text-lg text-[#1A1815]">Your messages</h1>
          <span className="text-sm text-[#8C8478]">Send a message to start a chat.</span>
        </div>
      )}
    </div>
  );
};

export default ChatPage;