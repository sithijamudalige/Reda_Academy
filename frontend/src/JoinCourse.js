import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Spinner, Alert } from "react-bootstrap";
import UserNavbar from "./components/UserNavbar";

const JoinCoursePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ username: "", address: "" });
  const [paymentStatus, setPaymentStatus] = useState(null);

  // Fetch course details by ID
  const fetchCourse = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/courses/${id}`, {
        credentials: "include",
      });
      const data = await res.json();
      setCourse(data);
    } catch (err) {
      console.error("Error fetching course:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle payment process
  const handlePayment = async (e) => {
    e.preventDefault();
    setPaymentStatus("processing");

    try {
      // Simulate real payment process delay
      await new Promise((resolve) => setTimeout(resolve, 2500));

      // Calculate admission fee (e.g., 20% of full price)
      const admissionFee = (course.full_price * 0.2).toFixed(2);
      const remainingBalance = (course.full_price - admissionFee).toFixed(2);

      // Send payment confirmation to backend
      const res = await fetch("http://localhost:5000/api/payment/success", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          course_id: course.id,
          course_name: course.course_name,
          username: formData.username,
          address: formData.address,
          admission_fee: admissionFee,
          remaining_balance: remainingBalance,
        }),
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        console.log("Admission payment success:", data);
        setPaymentStatus("success");

        // Optional: Redirect after short delay
        setTimeout(() => {
          navigate("/dashboard");
        }, 3000);
      } else {
        console.error("Payment failed:", data);
        setPaymentStatus("failed");
        alert(data.msg || "Payment failed. Try again.");
      }
    } catch (err) {
      console.error("Error:", err);
      setPaymentStatus("failed");
      alert("Payment failed. Try again.");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading course...</p>
      </div>
    );
  }

  if (!course) {
    return <p className="text-center mt-5">❌ Course not found.</p>;
  }

  // Calculate admission fee (20% of total)
  const admissionFee = (course.full_price * 0.2).toFixed(2);
  const remainingBalance = (course.full_price - admissionFee).toFixed(2);

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <UserNavbar />

      <Container className="py-5" style={{ maxWidth: "700px" }}>
        <Card className="shadow-sm border-0">
          <Card.Body>
            <h3 className="fw-bold text-center mb-4">
              🎓 Admission Payment – {course.course_name}
            </h3>

            <Card.Text className="text-muted text-center mb-3">
              <b>Instructor:</b> {course.teacher_name || "Unknown"} <br />
              <b>Duration:</b> {course.course_duration} <br />
              <b>Total Course Fee:</b> ${course.full_price}
            </Card.Text>

            {/* Payment Success */}
            {paymentStatus === "success" && (
              <Alert variant="success" className="text-center">
                ✅ Admission payment successful! You are now enrolled in{" "}
                <b>{course.course_name}</b>.<br />
                Redirecting to your dashboard...
              </Alert>
            )}

            {/* Payment Failed */}
            {paymentStatus === "failed" && (
              <Alert variant="danger" className="text-center">
                ❌ Payment failed. Please try again.
              </Alert>
            )}

            {/* Payment Form */}
            {paymentStatus !== "success" && (
              <Form onSubmit={handlePayment}>
                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    name="username"
                    placeholder="Enter your name"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    placeholder="Enter your address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {paymentStatus === "processing" ? (
                  <div className="text-center">
                    <Spinner animation="border" />
                    <p className="mt-2">Redirecting to GovPay...</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-3 text-center">
                      <p className="fw-semibold mb-1">💳 Payment Summary</p>
                      <p>
                        You’re paying the <b>admission fee</b> for{" "}
                        <b>{course.course_name}</b>.
                      </p>
                      <p>
                        <b>Admission Fee:</b> ${admissionFee} <br />
                        <b>Remaining Balance:</b> ${remainingBalance}
                      </p>
                    </div>

                    <Button
                      type="submit"
                      variant="success"
                      className="w-100 py-2 fw-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, #28a745, #218838)",
                        border: "none",
                      }}
                    >
                      💰 Pay Admission Fee (GovPay)
                    </Button>
                  </>
                )}
              </Form>
            )}

            <div className="text-center mt-4">
              <Button
                variant={paymentStatus === "success" ? "primary" : "secondary"}
                onClick={() => navigate("/dashboard")}
              >
                {paymentStatus === "success"
                  ? "Back to Dashboard"
                  : "Cancel and Return"}
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default JoinCoursePage;
