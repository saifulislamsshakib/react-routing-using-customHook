import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Posts.css";
import { useFetch } from "./fetchHook";
const Users = () => {
  const {
    isLoading,
    errorMessage,
    data: users,
  } = useFetch(`https://jsonplaceholder.typicode.com/users`, []);

  return (
    <div className="Post-container">
      <h2>All users</h2>
      {isLoading && <h3>Loading...</h3>}
      {errorMessage && <h3>{errorMessage}</h3>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/user-details/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Users;
