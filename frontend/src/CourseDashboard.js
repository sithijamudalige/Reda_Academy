// src/pages/CourseDashboard.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const CourseDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch all courses
  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/courses/", {
        credentials: "include",
      });
      const data = await res.json();
      if (Array.isArray(data)) setCourses(data);
      else setCourses([]);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Delete course
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        alert("✅ Course deleted successfully!");
        fetchCourses(); // Refresh list
      } else {
        const data = await res.json();
        alert("❌ Failed to delete: " + (data.error || "Unknown error"));
        console.error(data);
      }
    } catch (err) {
      console.error("Error deleting course:", err);
      alert("⚠️ Something went wrong. Check console.");
    }
  };

  const closeModal = () => setSelectedCourse(null);

  return (
    <div className="container py-4">
      <h2 className="mb-3">All Courses</h2>

      <button
        onClick={() => navigate("/add-course")}
        className="btn btn-primary mb-4"
      >
        ➕ Add Course
      </button>


      <button
  onClick={() => navigate("/add-student-to-course")}
  className="btn btn-primary mb-4"
  style={{
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    fontSize: "16px",
    fontWeight: "500",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    transition: "0.3s",
  }}
  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
>
  <span style={{ fontSize: "18px" }}>➕</span> Add Student to Course
</button>

      {loading ? (
        <p>Loading courses...</p>
      ) : courses.length === 0 ? (
        <p>No courses found.</p>
      ) : (
        <div className="row">
          {courses.map((c) => (
            <div className="col-md-4 mb-4" key={c.id}>
              <div
                className="card h-100 shadow-sm"
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedCourse(c)}
              >
                {c.cover_photo ? (
                  <img
                    src={`http://localhost:5000/uploads/courses/${c.cover_photo}`}
                    className="card-img-top"
                    alt={c.course_name}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    className="bg-light d-flex align-items-center justify-content-center"
                    style={{ height: "180px" }}
                  >
                    No Image
                  </div>
                )}
                <div className="card-body">
                  <h5 className="card-title">{c.course_name}</h5>
                  <p className="card-text">
                    <b>Teacher:</b> {c.teacher_name} <br />
                    <b>Duration:</b> {c.course_duration} <br />
                    <b>Price:</b> ${c.full_price}
                  </p>
                  <div className="d-flex justify-content-between">
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/courses/update/${c.id}`);
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(c.id);
                      }}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for full course details */}
      {selectedCourse && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={closeModal}
        >
          <div
            className="modal-dialog modal-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedCourse.course_name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                {selectedCourse.cover_photo && (
                  <img
                    src={`http://localhost:5000/uploads/courses/${selectedCourse.cover_photo}`}
                    alt="cover"
                    className="img-fluid rounded mb-3"
                    style={{ maxHeight: "250px", objectFit: "cover" }}
                  />
                )}
                <p><b>Duration:</b> {selectedCourse.course_duration}</p>
                <p><b>Description:</b> {selectedCourse.course_description}</p>
                <p><b>Syllabus:</b> {selectedCourse.course_syllabus}</p>
                <p><b>Teacher:</b> {selectedCourse.teacher_name}</p>
                <p><b>Qualification:</b> {selectedCourse.teacher_qualification}</p>
                <p><b>Payment:</b> {selectedCourse.payment}</p>
                <p><b>Full Price:</b> ${selectedCourse.full_price}</p>
                <p><b>Admission Fees:</b> ${selectedCourse.admission_fees}</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDashboard;
