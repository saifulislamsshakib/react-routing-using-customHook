import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Posts.css";
import { useFetch } from "./fetchHook";

const Posts = () => {
  const {
    data: posts,
    isLoading,
    errorMessage,
  } = useFetch(`https://jsonplaceholder.typicode.com/posts`, []);

  return (
    <div className="Post-container">
      <h2>All-posts</h2>
      {isLoading && <h3>Loading...</h3>}
      {errorMessage && <h3>{errorMessage}</h3>}

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;
