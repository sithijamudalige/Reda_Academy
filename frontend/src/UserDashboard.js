import React, { useEffect, useState } from "react";
import UserNavbar from "./components/UserNavbar";
import { Card, Button, Row, Col, Spinner, Container, Modal } from "react-bootstrap";

const UserDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const fetchCourses = async () => {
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

  const handleCloseModal = () => setSelectedCourse(null);

  // 🆕 Function to handle "Join Now"
  const handleJoinNow = (course) => {
    // You can replace the URL with your actual enrollment or payment page
    const joinUrl = `http://localhost:3000/join-course/${course.id}`;
    window.open(joinUrl, "_blank"); // opens in new tab/window
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <UserNavbar />

      <Container className="py-5">
        <h2 className="text-center mb-5 fw-bold">🎓 Explore Our Courses</h2>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2 text-muted">Loading courses...</p>
          </div>
        ) : courses.length === 0 ? (
          <p className="text-center text-muted">No courses available right now.</p>
        ) : (
          <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
            {courses.map((course) => (
              <Col key={course.id}>
                <Card className="h-100 shadow-sm border-0">
                  {course.cover_photo ? (
                    <Card.Img
                      variant="top"
                      src={`http://localhost:5000/uploads/courses/${course.cover_photo}`}
                      alt={course.course_name}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="d-flex align-items-center justify-content-center bg-light"
                      style={{ height: "200px", color: "#6c757d" }}
                    >
                      No Image
                    </div>
                  )}

                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fw-bold">{course.course_name}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">
                      👨‍🏫 {course.teacher_name || "Unknown Teacher"}
                    </Card.Subtitle>
                    <Card.Text className="text-muted mb-2">
                      ⏳ {course.course_duration}
                    </Card.Text>
                    <h5 className="text-success fw-bold mb-3">${course.full_price}</h5>

                    <Card.Text className="flex-grow-1 text-truncate">
                      {course.course_description || "No description provided."}
                    </Card.Text>

                    <Button
                      variant="primary"
                      className="mt-auto"
                      onClick={() => setSelectedCourse(course)}
                    >
                      View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* Modal */}
      {selectedCourse && (
        <Modal show={true} onHide={handleCloseModal} size="lg" centered>
          <Modal.Header closeButton>
            <Modal.Title>{selectedCourse.course_name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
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
          </Modal.Body>
          <Modal.Footer>
            {/* 🆕 Join Now Button */}
            <Button
              variant="success"
              onClick={() => handleJoinNow(selectedCourse)}
            >
              Join Now
            </Button>

            <Button variant="secondary" onClick={handleCloseModal}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
};

export default UserDashboard;
