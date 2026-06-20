import React from "react";
import Post from "./Post";
import { useSelector } from "react-redux";
import { Camera } from "lucide-react";

const Posts = () => {
  const { posts = [] } = useSelector((store) => store.post);

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Camera size={40} className="text-[#7F77DD] mb-3" />
        <h2 className="font-serif text-lg text-[#1A1815]">No posts yet</h2>
        <p className="text-sm text-[#8C8478] mt-1 max-w-xs">
          Follow people or create your first post to see it show up here.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {posts.map((post) => (
        <Post key={post._id} post={post} />
      ))}
    </div>
  );
};

export default Posts;