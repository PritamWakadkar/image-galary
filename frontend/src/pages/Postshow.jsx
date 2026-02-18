import React, { useEffect, useState } from "react";
import axios from "axios";

const Postshow = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image: "https://ik.imagekit.io/a9a7cm0tf/image_b-vFVBtD-.jpg",
      caption: "Beautiful scenery",
    },
  ]);

  useEffect(() => {
    
      axios.get("http://localhost:3000/post")
      .then((res) => {
        setPosts(res.data.post);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
      });
  }, []); // ✅ IMPORTANT: empty dependency array

  return (
    <section className="feed-section">
      {posts.map((post) => (
        <div key={post._id} className="post-card">
          <img src={post.image} alt="post" />
          <h3>Caption: {post.caption}</h3>
        </div>
      ))}
    </section>
  );
};

export default Postshow;
