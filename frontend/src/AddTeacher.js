import React, { useState, useEffect } from "react";

// AddTeacher Component
const AddTeacher = ({ onTeacherAdded }) => {
  const [form, setForm] = useState({
    lecturer_name: "",
    address: "",
    telephone: "",
    qualification: "",
    rate_per_hour: "",
    username: "",
    password: "",
    module_name: "",
    no_of_hours_allocated: "",
  });
  const [profilePic, setProfilePic] = useState(null);
  const [error, setError] = useState(""); // For error messages

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setProfilePic(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    const formData = new FormData();
    for (const key in form) {
      formData.append(key, form[key]);
    }
    if (profilePic) formData.append("profile_pic", profilePic);

    try {
      const res = await fetch("http://localhost:5000/api/teachers/add", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to add teacher");
        return;
      }

      // Reset form on success
      setForm({
        lecturer_name: "",
        address: "",
        telephone: "",
        qualification: "",
        rate_per_hour: "",
        username: "",
        password: "",
        module_name: "",
        no_of_hours_allocated: "",
      });
      setProfilePic(null);

      if (onTeacherAdded) onTeacherAdded(); // Refresh list
    } catch (err) {
      setError("Network error: Could not add teacher");
      console.error(err);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Add New Teacher</h3>
      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <input name="lecturer_name" value={form.lecturer_name} onChange={handleChange} placeholder="Lecturer Name" required />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
        <input name="telephone" value={form.telephone} onChange={handleChange} placeholder="Telephone" />
        <input name="qualification" value={form.qualification} onChange={handleChange} placeholder="Qualification" />
        <input name="rate_per_hour" value={form.rate_per_hour} onChange={handleChange} placeholder="Rate per hour" />
        <input name="username" value={form.username} onChange={handleChange} placeholder="Username" required />
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" required />
        <input name="module_name" value={form.module_name} onChange={handleChange} placeholder="Module Name" />
        <input name="no_of_hours_allocated" value={form.no_of_hours_allocated} onChange={handleChange} placeholder="Hours Allocated" />
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <button type="submit">Add Teacher</button>
      </form>
    </div>
  );
};

export default AddTeacher;
