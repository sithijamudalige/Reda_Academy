// src/pages/AddCourse.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AddCourse = () => {
  const [formData, setFormData] = useState({
    course_name: "",
    course_duration: "",
    course_description: "",
    course_syllabus: "",
    teacher_name: "",
    teacher_qualification: "",
    duration: "",
    payment: "",
    full_price: "",
    admission_fees: "",
    cover_photo: null,
  });

  const [teachers, setTeachers] = useState([]); // ✅ store teachers list
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // ✅ Fetch teachers from DB when page loads
  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/teachers/", {
          credentials: "include",
        });
        const data = await res.json();

        if (Array.isArray(data)) {
          setTeachers(data);
        } else {
          setTeachers([]);
        }
      } catch (err) {
        console.error("Error fetching teachers:", err);
        setTeachers([]);
      }
    };

    fetchTeachers();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cover_photo") {
      setFormData({ ...formData, cover_photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null) data.append(key, formData[key]);
    });

    try {
      const res = await fetch("http://localhost:5000/api/courses/add", {
        method: "POST",
        body: data,
      });

      const result = await res.json();
      if (res.ok) {
        setMessage("✅ " + result.message);
        setTimeout(() => navigate("/courses"), 1500);
      } else {
        setMessage("❌ " + (result.error || "Failed to add course"));
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("⚠️ Something went wrong");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-bold mb-4">➕ Add New Course</h2>

      {message && <p className="mb-3 text-red-500">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="course_name"
          placeholder="Course Name"
          value={formData.course_name}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <input
          type="text"
          name="course_duration"
          placeholder="Course Duration"
          value={formData.course_duration}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <textarea
          name="course_description"
          placeholder="Course Description"
          value={formData.course_description}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <textarea
          name="course_syllabus"
          placeholder="Course Syllabus"
          value={formData.course_syllabus}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        {/* ✅ Teacher Dropdown */}
        <select
          name="teacher_name"
          value={formData.teacher_name}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        >
          <option value="">-- Select Teacher --</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.lecturer_name}>
              {t.lecturer_name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="teacher_qualification"
          placeholder="Teacher Qualification"
          value={formData.teacher_qualification}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration (optional)"
          value={formData.duration}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="payment"
          placeholder="Payment Method"
          value={formData.payment}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="number"
          name="full_price"
          placeholder="Full Price"
          value={formData.full_price}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="number"
          name="admission_fees"
          placeholder="Admission Fees"
          value={formData.admission_fees}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <input
          type="file"
          name="cover_photo"
          accept="image/*"
          onChange={handleChange}
          className="w-full"
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Save Course
        </button>
      </form>
    </div>
  );
};

export default AddCourse;
