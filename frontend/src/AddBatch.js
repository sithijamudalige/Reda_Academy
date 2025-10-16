import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function AddBatch() {
  const { courseId } = useParams(); // get course ID from URL
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Batch state
  const [batchName, setBatchName] = useState("");

  useEffect(() => {
    if (!courseId) {
      setError("No course ID provided in URL.");
      setLoading(false);
      return;
    }

    const fetchCourse = async () => {
      try {
        console.log("Fetching course with ID:", courseId);
        const response = await axios.get(`http://localhost:5000/api/courses/${courseId}`);
        console.log("Course response:", response.data);
        setCourse(response.data);
      } catch (err) {
        console.error("Error fetching course:", err);
        setError(
          err.response?.data?.error || "Failed to load course data. Check backend or course ID."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  const handleAddBatch = async (e) => {
    e.preventDefault();

    if (!batchName) return alert("Batch name is required");

    try {
      console.log("Adding batch:", batchName, "for course ID:", courseId);
      // Replace with your actual backend endpoint for adding a batch
      const response = await axios.post(`http://localhost:5000/api/batches`, {
        course_id: courseId,
        batch_name: batchName,
      });
      console.log("Batch added response:", response.data);
      alert("Batch added successfully!");
      setBatchName("");
    } catch (err) {
      console.error("Error adding batch:", err);
      alert("Failed to add batch. Check console for details.");
    }
  };

  if (loading) return <div>Loading course details...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!course) return <div>Course not found</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Batch for Course: {course.course_name}</h2>
      {course.cover_photo && (
        <img
          src={`http://localhost:5000/api/courses/cover/${course.cover_photo}`}
          alt={course.course_name}
          width="200"
          style={{ marginBottom: "10px" }}
        />
      )}
      <p><strong>Duration:</strong> {course.course_duration}</p>
      <p><strong>Teacher:</strong> {course.teacher_name}</p>
      <p><strong>Description:</strong> {course.course_description}</p>

      <form onSubmit={handleAddBatch} style={{ marginTop: "20px" }}>
        <label>
          Batch Name:
          <input
            type="text"
            value={batchName}
            onChange={(e) => setBatchName(e.target.value)}
            required
          />
        </label>
        <button type="submit" style={{ marginLeft: "10px" }}>Add Batch</button>
      </form>
    </div>
  );
}

export default AddBatch;
