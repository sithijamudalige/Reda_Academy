import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    full_name: "",
    email: "",
    role: "user", // default role
    initials: "",
    contact_number: "",
    guardian_name: "",
    guardian_number: "",
    address: "",
  });

  const [profilePic, setProfilePic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch existing user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${id}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch user details");
        const data = await res.json();

        setForm({
          username: data.username || "",
          full_name: data.full_name || "",
          email: data.email || "",
          role: data.role || "user",
          initials: data.initials || "",
          contact_number: data.contact_number || "",
          guardian_name: data.guardian_name || "",
          guardian_number: data.guardian_number || "",
          address: data.address || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  // Handle text input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle profile picture file input
  const handleFileChange = (e) => {
    setProfilePic(e.target.files[0]);
  };

  // Submit updated user data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      for (const key in form) {
        if (form[key]) formData.append(key, form[key]);
      }

      if (profilePic) {
        formData.append("profile_pic", profilePic);
      }

      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "PUT",
        credentials: "include",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to update user");

      alert("User updated successfully!");
      navigate("/admin-users"); // 👈 navigate to AdminUsers page
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading user details...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          name="full_name"
          value={form.full_name}
          onChange={handleChange}
          placeholder="Full Name"
          required
        />
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />

        {/* 👇 Role dropdown */}
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="student">Student</option>
        </select>

        <input
          name="initials"
          value={form.initials}
          onChange={handleChange}
          placeholder="Initials"
        />
        <input
          name="contact_number"
          value={form.contact_number}
          onChange={handleChange}
          placeholder="Contact Number"
        />
        <input
          name="guardian_name"
          value={form.guardian_name}
          onChange={handleChange}
          placeholder="Guardian Name"
        />
        <input
          name="guardian_number"
          value={form.guardian_number}
          onChange={handleChange}
          placeholder="Guardian Number"
        />
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
        />

        <input type="file" onChange={handleFileChange} accept="image/*" />
        <br />
        <button type="submit" style={{ marginTop: "10px" }}>
          Update User
        </button>
      </form>
    </div>
  );
};

export default EditUser;
