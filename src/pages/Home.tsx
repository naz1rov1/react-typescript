import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers } from "../api/users";
import "../index.css";
import img from "../assets/pexels-photo-1222271.jpeg"



interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
}

const Home = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  const { data: users, isLoading, isError } = useQuery<IUser[]>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isLoading) return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>;
  if (isError) return <p style={{ textAlign: "center", marginTop: "40px", color: "red" }}>Error!</p>;

  const filteredUsers = users
    ?.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((u) => (filter ? u.username === filter : true));

  return (
    <div className="home-container">
      <h1> Users</h1>

     
      <div className="search-filter">
        <input
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All</option>
          {users?.map((u) => (
            <option key={u.id} value={u.username}>
              {u.username}
            </option>
          ))}
        </select>
      </div>    

    
      <div className="users-grid">
        {filteredUsers?.map((user) => (
          <div
            key={user.id}
            onClick={() => navigate(`/users/${user.id}`)}
            className="user-card"
          >
             <img
         src={img} 
          alt={user.name}
          className="user-avatar"
           />
            <h2>{user.name}</h2>
            <p className="username">@{user.username}</p>
            <p className="email">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
