import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    user_id: "",
    course_id: "",
    batch: "No batch yet",
    enrollment_date: "",
    admission_payment_date: "",
    installment_1_date: "",
    installment_2_date: "",
    installment_3_date: "",
    installment_4_date: "",
  });

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch student and courses
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student
        const resStudent = await fetch(`http://localhost:5000/api/students/${id}`, {
          credentials: "include",
        });
        if (!resStudent.ok) throw new Error("Failed to fetch student details");
        const studentData = await resStudent.json();

        setForm({
          username: studentData.username || "",
          user_id: studentData.user_id || "",
          course_id: studentData.course_id || "",
          batch: studentData.batch || "No batch yet",
          enrollment_date: studentData.enrollment_date || "",
          admission_payment_date: studentData.admission_payment_date || "",
          installment_1_date: studentData.installment_1_date || "",
          installment_2_date: studentData.installment_2_date || "",
          installment_3_date: studentData.installment_3_date || "",
          installment_4_date: studentData.installment_4_date || "",
        });

        // Fetch all courses
        const resCourses = await fetch("http://localhost:5000/api/courses/", {
          credentials: "include",
        });
        if (!resCourses.ok) throw new Error("Failed to fetch courses");
        const courseData = await resCourses.json();
        setCourses(courseData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/api/students/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to update student");

      alert("Student updated successfully!");
      navigate("/admin-students");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading student details...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Edit Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
        <input
          name="user_id"
          value={form.user_id}
          onChange={handleChange}
          placeholder="User ID"
          required
        />

        {/* Course dropdown */}
        <label>
          Course:
          <select
            name="course_id"
            value={form.course_id}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select course
            </option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.course_name}
              </option>
            ))}
          </select>
        </label>

        <input
          name="batch"
          value={form.batch}
          onChange={handleChange}
          placeholder="Batch"
        />

        <label>
          Enrollment Date:
          <input
            type="date"
            name="enrollment_date"
            value={form.enrollment_date || ""}
            onChange={handleChange}
          />
        </label>

        <label>
          Admission Payment Date:
          <input
            type="date"
            name="admission_payment_date"
            value={form.admission_payment_date || ""}
            onChange={handleChange}
          />
        </label>

        {/* Clearable installment dates */}
        <label>
          Installment 1:
          <input
            type="date"
            name="installment_1_date"
            value={form.installment_1_date || ""}
            onChange={handleChange}
          />
        </label>
        <label>
          Installment 2:
          <input
            type="date"
            name="installment_2_date"
            value={form.installment_2_date || ""}
            onChange={handleChange}
          />
        </label>
        <label>
          Installment 3:
          <input
            type="date"
            name="installment_3_date"
            value={form.installment_3_date || ""}
            onChange={handleChange}
          />
        </label>
        <label>
          Installment 4:
          <input
            type="date"
            name="installment_4_date"
            value={form.installment_4_date || ""}
            onChange={handleChange}
          />
        </label>

        <button type="submit" style={{ marginTop: "10px" }}>
          Update Student
        </button>
      </form>
    </div>
  );
};

export default EditStudent;
