import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DisplayStudents = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const navigate = useNavigate();

  // Fetch courses
  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/courses/", {
        credentials: "include",
      });
      const data = await res.json();
      if (Array.isArray(data)) setCourses(data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  // Fetch students
  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/students/", {
        credentials: "include",
      });
      const data = await res.json();
      if (Array.isArray(data)) setStudents(data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchStudents();
  }, []);

  const getCourseName = (course_id) => {
    const course = courses.find((c) => c.id === course_id);
    return course ? course.course_name : "Unknown";
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/students/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete student");

      alert("Student deleted successfully!");
      fetchStudents();
    } catch (err) {
      console.error("Error deleting student:", err);
      alert("Error deleting student. Check console for details.");
    }
  };

  const closeModal = () => setSelectedStudent(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Students</h2>
      <button
        onClick={() => navigate("/students/add")}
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
        ➕ Add Student
      </button>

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
            <th>ID</th>
            <th>Username</th>
            <th>Course</th>
            <th>Batch</th>
            <th>Enrollment Date</th>
            <th>Admission Payment</th>
            <th>Installment 1</th>
            <th>Installment 2</th>
            <th>Installment 3</th>
            <th>Installment 4</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((s) => (
              <tr key={s.id} onClick={() => setSelectedStudent(s)}>
                <td>{s.id}</td>
                <td>{s.username}</td>
                <td>{getCourseName(s.course_id)}</td>
                <td>{s.batch}</td>
                <td>{s.enrollment_date}</td>
                <td>{s.admission_payment_date}</td>
                <td>{s.installment_1_date}</td>
                <td>{s.installment_2_date}</td>
                <td>{s.installment_3_date}</td>
                <td>{s.installment_4_date}</td>
                <td>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/students/update/${s.id}`);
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
                      handleDelete(s.id);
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
              <td colSpan="11" style={{ textAlign: "center" }}>
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {selectedStudent && (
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
            <h3>Student Details</h3>
            <p><b>Username:</b> {selectedStudent.username}</p>
            <p><b>Course:</b> {getCourseName(selectedStudent.course_id)}</p>
            <p><b>Batch:</b> {selectedStudent.batch}</p>
            <p><b>Enrollment Date:</b> {selectedStudent.enrollment_date}</p>
            <p><b>Admission Payment Date:</b> {selectedStudent.admission_payment_date}</p>
            <p><b>Installment 1:</b> {selectedStudent.installment_1_date}</p>
            <p><b>Installment 2:</b> {selectedStudent.installment_2_date}</p>
            <p><b>Installment 3:</b> {selectedStudent.installment_3_date}</p>
            <p><b>Installment 4:</b> {selectedStudent.installment_4_date}</p>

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

export default DisplayStudents;
