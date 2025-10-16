import React, { useState, useEffect } from "react";

const AddStudent = () => {
  const [form, setForm] = useState({
    username: "",        // This will be filled automatically when user is selected
    user_id: "",
    course_id: "",
    batch: "",
    enrollment_date: "",
    admission_payment_date: "",
    installment_1_date: "",
    installment_2_date: "",
    installment_3_date: "",
    installment_4_date: "",
  });

  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resUsers = await fetch("http://localhost:5000/api/users", { credentials: "include" });
        const usersData = await resUsers.json();
        setUsers(usersData);

        const resCourses = await fetch("http://localhost:5000/api/courses", { credentials: "include" });
        const coursesData = await resCourses.json();
        setCourses(coursesData);
      } catch (err) {
        console.error("Failed to fetch data:", err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // If user_id is selected, automatically fill the username field
    if (name === "user_id") {
      const selectedUser = users.find((u) => u.id === parseInt(value));
      setForm({ ...form, user_id: value, username: selectedUser ? selectedUser.username : "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to add student");

      alert("✅ Student added successfully!");
      setForm({
        username: "",
        user_id: "",
        course_id: "",
        batch: "",
        enrollment_date: "",
        admission_payment_date: "",
        installment_1_date: "",
        installment_2_date: "",
        installment_3_date: "",
        installment_4_date: "",
      });
    } catch (err) {
      alert("❌ Error adding student: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <label>User:</label>
        <select name="user_id" value={form.user_id} onChange={handleChange} required>
          <option value="">Select User</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.username} {/* Ensure your API returns 'username' */}
            </option>
          ))}
        </select>

        <label>Course:</label>
        <select name="course_id" value={form.course_id} onChange={handleChange} required>
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.course_name}
            </option>
          ))}
        </select>

        <label>Batch:</label>
        <input name="batch" value={form.batch} onChange={handleChange} placeholder="Batch" />

        <label>Enrollment Date:</label>
        <input type="date" name="enrollment_date" value={form.enrollment_date} onChange={handleChange} />

        <label>Admission Payment Date:</label>
        <input type="date" name="admission_payment_date" value={form.admission_payment_date} onChange={handleChange} />

        <label>Installment 1:</label>
        <input type="date" name="installment_1_date" value={form.installment_1_date} onChange={handleChange} />

        <label>Installment 2:</label>
        <input type="date" name="installment_2_date" value={form.installment_2_date} onChange={handleChange} />

        <label>Installment 3:</label>
        <input type="date" name="installment_3_date" value={form.installment_3_date} onChange={handleChange} />

        <label>Installment 4:</label>
        <input type="date" name="installment_4_date" value={form.installment_4_date} onChange={handleChange} />

        <button type="submit" style={{ marginTop: "15px" }}>Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;
