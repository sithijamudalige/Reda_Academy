import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DisplayUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const navigate = useNavigate();

  // ----------------------------
  // Fetch all users (after login)
  // ----------------------------
  const fetchUsers = async () => {
    try {
      // Super Admin login
      const loginRes = await fetch("http://localhost:5000/api/super-admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: "reda", password: "20180807" }),
      });

      if (loginRes.status !== 200) {
        console.error("Super Admin login failed");
        setUsers([]);
        return;
      }

      // Fetch all users
      const res = await fetch("http://localhost:5000/api/users/", {
        credentials: "include",
      });

      const data = await res.json();

      if (Array.isArray(data)) setUsers(data);
      else console.error("Unexpected users response:", data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ----------------------------
  // Delete a user
  // ----------------------------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete user");

      alert("User deleted successfully!");
      fetchUsers(); // Refresh list
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Error deleting user. Check console for details.");
    }
  };

  // ----------------------------
  // Close modal
  // ----------------------------
  const closeModal = () => setSelectedUser(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Users</h2>

      {/* Add User Button */}
      <button
        onClick={() => navigate("/users/add")}
        style={{
          padding: "10px 15px",
          marginBottom: "20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        ➕ Add User
      </button>

      {/* User Table */}
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{
          width: "100%",
          cursor: "pointer",
          textAlign: "center",
          borderCollapse: "collapse",
        }}
      >
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th>Profile</th>
            <th>Full Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Contact</th>
            <th>Guardian</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(users) && users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id} onClick={() => setSelectedUser(u)}>
                <td>
                  {u.image_url ? (
                    <img
                      src={u.image_url}
                      alt="Profile"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        background: "#bbb",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      N/A
                    </div>
                  )}
                </td>
                <td>{u.full_name}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.contact_number || "-"}</td>
                <td>{u.guardian_name || "-"}</td>
                <td>{u.created_at}</td>
                <td>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/users/update/${u.id}`);
                    }}
                    style={{
                      marginRight: "8px",
                      backgroundColor: "#ffc107",
                      color: "#000",
                      border: "none",
                      borderRadius: "4px",
                      padding: "5px 8px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(u.id);
                    }}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      padding: "5px 8px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" style={{ textAlign: "center" }}>
                No users found or not authorized.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* User Detail Modal */}
      {selectedUser && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={closeModal}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "400px",
              maxHeight: "90%",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{selectedUser.full_name}</h3>
            {selectedUser.image_url && (
              <img
                src={selectedUser.image_url}
                alt="Profile"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  marginBottom: "10px",
                }}
              />
            )}
            <p><b>Username:</b> {selectedUser.username}</p>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Role:</b> {selectedUser.role}</p>
            <p><b>Initials:</b> {selectedUser.initials || "N/A"}</p>
            <p><b>Contact Number:</b> {selectedUser.contact_number || "N/A"}</p>
            <p><b>Guardian Name:</b> {selectedUser.guardian_name || "N/A"}</p>
            <p><b>Guardian Number:</b> {selectedUser.guardian_number || "N/A"}</p>
            <p><b>Address:</b> {selectedUser.address || "N/A"}</p>
            <p><b>Created At:</b> {selectedUser.created_at}</p>
            <button
              onClick={closeModal}
              style={{
                marginTop: "10px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisplayUsers;
