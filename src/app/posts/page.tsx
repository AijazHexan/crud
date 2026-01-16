"use client";

import { useEffect, useState } from "react";
import PostForm from "./PostForm";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [editPost, setEditPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    setPosts(await res.json());
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const deletePost = async (id: number) => {
    await fetch("/api/posts", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    fetchPosts();
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Posts CRUD</h1>

      <PostForm refresh={fetchPosts} editPost={editPost} />

      {posts.map((post) => (
        <div key={post.id} className="border p-4 rounded">
          <h2 className="font-semibold">{post.title}</h2>
          <p className="text-gray-600">{post.body}</p>

          <div className="flex gap-4 mt-3">
            <button
              onClick={() => setEditPost(post)}
              className="text-blue-600"
            >
              Edit
            </button>

            <button
              onClick={() => deletePost(post.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
