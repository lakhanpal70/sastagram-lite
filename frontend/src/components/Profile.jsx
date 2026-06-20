import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import useGetUserProfile from "@/hooks/useGetUserProfile";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AtSign, Heart, MessageCircle } from "lucide-react";

const Profile = () => {
  const { id: userId } = useParams();

  useGetUserProfile(userId);

  const [activeTab, setActiveTab] = useState("posts");
  const { user, userProfile } = useSelector((store) => store.auth);

  const isLoggedInUserProfile = user?._id === userProfile?._id;
  const isFollowing = false;

  const handleTabChange = (tab) => setActiveTab(tab);

  const posts = userProfile?.posts || [];
  const bookmarks = userProfile?.bookmarks || [];
  const displayedPost = activeTab === "posts" ? posts : bookmarks;

  if (!userProfile) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-[#8C8478]">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="flex max-w-5xl justify-center mx-auto pl-10">
      <div className="flex flex-col gap-16 p-8">
        <div className="grid grid-cols-2">
          <section className="flex items-center justify-center">
            <Avatar className="h-32 w-32">
              <AvatarImage src={userProfile.profilePicture} alt="profile" />
              <AvatarFallback className="bg-[#7F77DD] text-white text-3xl">
                {userProfile.username?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          </section>

          <section>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg text-[#1A1815]">
                  {userProfile.username}
                </span>
                {isLoggedInUserProfile ? (
                  <>
                    <Link to="/account/edit">
                      <Button
                        variant="secondary"
                        className="bg-white border border-[#E0DACB] text-[#1A1815] hover:bg-[#F0EAE0] h-8"
                      >
                        Edit profile
                      </Button>
                    </Link>
                    <Button
                      variant="secondary"
                      className="bg-white border border-[#E0DACB] text-[#1A1815] hover:bg-[#F0EAE0] h-8"
                    >
                      View archive
                    </Button>
                  </>
                ) : isFollowing ? (
                  <>
                    <Button
                      variant="secondary"
                      className="bg-white border border-[#E0DACB] text-[#1A1815] hover:bg-[#F0EAE0] h-8"
                    >
                      Unfollow
                    </Button>
                    <Button
                      variant="secondary"
                      className="bg-white border border-[#E0DACB] text-[#1A1815] hover:bg-[#F0EAE0] h-8"
                    >
                      Message
                    </Button>
                  </>
                ) : (
                  <Button className="bg-[#E8542E] hover:bg-[#cf4825] text-white h-8">
                    Follow
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-[#1A1815]">
                <p>
                  <span className="font-semibold">{posts.length}</span> posts
                </p>
                <p>
                  <span className="font-semibold">{userProfile.followers?.length || 0}</span> followers
                </p>
                <p>
                  <span className="font-semibold">{userProfile.following?.length || 0}</span> following
                </p>
              </div>

              <div className="flex flex-col gap-1 text-sm">
                <span className="font-semibold text-[#1A1815]">
                  {userProfile.bio || "bio here..."}
                </span>
                <Badge className="w-fit bg-[#F0EAE0] text-[#1A1815] hover:bg-[#F0EAE0]" variant="secondary">
                  <AtSign size={14} /> <span className="pl-1">{userProfile.username}</span>
                </Badge>
              </div>
            </div>
          </section>
        </div>

        <div className="border-t border-[#E0DACB]">
          <div className="flex items-center justify-center gap-10 text-sm">
            <span
              className={`py-3 cursor-pointer ${
                activeTab === "posts"
                  ? "font-medium text-[#E8542E] border-t-2 border-[#E8542E] -mt-px"
                  : "text-[#8C8478]"
              }`}
              onClick={() => handleTabChange("posts")}
            >
              POSTS
            </span>
            <span
              className={`py-3 cursor-pointer ${
                activeTab === "saved"
                  ? "font-medium text-[#E8542E] border-t-2 border-[#E8542E] -mt-px"
                  : "text-[#8C8478]"
              }`}
              onClick={() => handleTabChange("saved")}
            >
              SAVED
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1">
            {displayedPost.length > 0 ? (
              displayedPost.map((post) => (
                <div key={post._id} className="relative group cursor-pointer">
                  <img
                    src={post.image}
                    alt="post"
                    className="rounded-sm my-2 w-full aspect-square object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#1A1815]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center text-white space-x-4">
                      <button className="flex items-center gap-2">
                        <Heart size={18} />
                        <span className="text-sm">{post.likes?.length || 0}</span>
                      </button>
                      <button className="flex items-center gap-2">
                        <MessageCircle size={18} />
                        <span className="text-sm">{post.comments?.length || 0}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-[#8C8478] mt-5 col-span-3">No posts yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;