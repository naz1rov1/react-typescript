import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "../index.css";
import img from "../assets/pexels-photo-1222271.jpeg"

interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

const fetchUserById = async (id: string) => {
  const res = await axios.get(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  return res.data;
};

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: user, isLoading } = useQuery<IUser>({
    queryKey: ["user", id],
    queryFn: () => fetchUserById(id!),
  });

  if (isLoading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  return (
    <div className="user-detail-container">
  
      <div className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </div>

      
      <img src={img} alt={user?.name} />

      <h1>{user?.name}</h1>

      <p><b>Username:</b> {user?.username}</p>
      <p><b>Email:</b> {user?.email}</p>
      <p><b>Phone:</b> {user?.phone}</p>
      <p><b>Website:</b> {user?.website}</p>
    </div>
  );
};

export default UserDetail;
