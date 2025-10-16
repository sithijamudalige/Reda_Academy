import React, { useEffect, useState } from "react";
import axios from "axios";

function UserSettings() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token"); // Get token from localStorage
        const res = await axios.get("http://127.0.0.1:5000/api/user", {
          headers: {
            Authorization: `Bearer ${token}`, // Send token in headers
          },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Failed to load user data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>User Settings</h2>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      {/* Add form here to edit username/email if needed */}
    </div>
  );
}

export default UserSettings;
