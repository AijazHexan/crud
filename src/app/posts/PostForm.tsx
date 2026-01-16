"use client";

import { useEffect, useState } from "react";

export default function PostForm({
  refresh,
  editPost,
}: {
  refresh: () => void;
  editPost: any;
}) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (editPost) {
      setTitle(editPost.title);
      setBody(editPost.body);
    }
  }, [editPost]);

  const submit = async () => {
    await fetch("/api/posts", {
      method: editPost ? "PUT" : "POST",
      body: JSON.stringify({
        id: editPost?.id,
        title,
        body,
      }),
    });

    setTitle("");
    setBody("");
    refresh();
  };

  return (
    <div className="border p-4 rounded space-y-3">
      <input
        className="border p-2 w-full"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="border p-2 w-full"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button
        onClick={submit}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {editPost ? "Update Post" : "Add Post"}
      </button>
    </div>
  );
}
