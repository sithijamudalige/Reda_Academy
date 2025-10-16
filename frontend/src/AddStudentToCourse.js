import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  // Fetch all courses from backend
  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/courses", {
        credentials: "include",
      });
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Available Courses</h2>
      <div className="row mt-3">
        {courses.length > 0 ? (
          courses.map((course) => (
            <div className="col-md-4 mb-4" key={course.id}>
              <div className="card h-100 shadow-sm">
                {course.cover_photo && (
                  <img
                    src={`http://localhost:5000/uploads/courses/${course.cover_photo}`}
                    className="card-img-top"
                    alt={course.course_name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{course.course_name}</h5>
                  <p className="card-text">
                    <strong>Duration:</strong> {course.course_duration} <br />
                    <strong>Teacher:</strong> {course.teacher_name} <br />
                    <strong>Full Price:</strong> ${course.full_price}
                  </p>
                  <button
                    className="btn btn-success mt-auto"
                    onClick={() => navigate(`/add-batch/${course.id}`)}
                  >
                    ➕ Add Batch
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No courses available</p>
        )}
      </div>
    </div>
  );
};

export default Courses;
