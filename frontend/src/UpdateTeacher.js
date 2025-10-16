import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const UpdateTeacher = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/teachers/${id}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch teacher");
        const data = await res.json();

        setForm({
          lecturer_name: data.lecturer_name || "",
          address: data.address || "",
          telephone: data.telephone || "",
          qualification: data.qualification || "",
          rate_per_hour: data.rate_per_hour || "",
          username: data.username || "",
          password: "",
          module_name: data.module_name || "",
          no_of_hours_allocated: data.no_of_hours_allocated || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeacher();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setProfilePic(e.target.files[0]);
  };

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

      const res = await fetch(`http://localhost:5000/api/teachers/${id}`, {
        method: "PUT",
        credentials: "include",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to update teacher");
      navigate("/teachers"); // back to teacher list
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading teacher details...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      <h2>Update Teacher</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="lecturer_name" value={form.lecturer_name} onChange={handleChange} placeholder="Lecturer Name" required />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
        <input name="telephone" value={form.telephone} onChange={handleChange} placeholder="Telephone" />
        <input name="qualification" value={form.qualification} onChange={handleChange} placeholder="Qualification" />
        <input name="rate_per_hour" value={form.rate_per_hour} onChange={handleChange} placeholder="Rate per hour" />
        <input name="username" value={form.username} onChange={handleChange} placeholder="Username" required />
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password (leave blank to keep old)" />
        <input name="module_name" value={form.module_name} onChange={handleChange} placeholder="Module Name" />
        <input name="no_of_hours_allocated" value={form.no_of_hours_allocated} onChange={handleChange} placeholder="Hours Allocated" />
        <input type="file" onChange={handleFileChange} accept="image/*" />
        <button type="submit">Update Teacher</button>
      </form>
    </div>
  );
};

export default UpdateTeacher;
