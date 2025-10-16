// src/components/CourseCardWithDetails.js
import React, { useState } from "react";

const CourseCardWithDetails = ({ course, onEdit, onDelete }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showJoin, setShowJoin] = useState(false);

  const toggleModal = () => setShowDetails(!showDetails);
  const toggleJoin = () => setShowJoin(!showJoin);

  return (
    <>
      <div className="card h-100 shadow-sm">
        {course.cover_photo ? (
          <img
            src={`http://localhost:5000/uploads/courses/${course.cover_photo}`}
            className="card-img-top"
            alt="cover"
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
          <h5 className="card-title">{course.course_name}</h5>
          <p className="card-text">
            <b>Teacher:</b> {course.teacher_name} <br />
            <b>Duration:</b> {course.course_duration} <br />
            <b>Price:</b> ${course.full_price}
          </p>

          <div className="d-flex justify-content-between flex-wrap">
            <button className="btn btn-sm btn-info" onClick={toggleModal}>
              🔍 View Details
            </button>
            <button className="btn btn-sm btn-success" onClick={toggleJoin}>
              🚀 Join Now
            </button>
            <button className="btn btn-sm btn-warning" onClick={() => onEdit(course.id)}>
              ✏️ Edit
            </button>
            <button className="btn btn-sm btn-danger" onClick={() => onDelete(course.id)}>
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={toggleModal}
        >
          <div className="modal-dialog modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{course.course_name}</h5>
                <button className="btn-close" onClick={toggleModal}></button>
              </div>
              <div className="modal-body">
                {course.cover_photo && (
                  <img
                    src={`http://localhost:5000/uploads/courses/${course.cover_photo}`}
                    alt="cover"
                    className="img-fluid rounded mb-3"
                  />
                )}
                <p><b>Duration:</b> {course.course_duration}</p>
                <p><b>Description:</b> {course.course_description}</p>
                <p><b>Syllabus:</b> {course.course_syllabus}</p>
                <p><b>Teacher:</b> {course.teacher_name}</p>
                <p><b>Qualification:</b> {course.teacher_qualification}</p>
                <p><b>Payment:</b> {course.payment}</p>
                <p><b>Full Price:</b> ${course.full_price}</p>
                <p><b>Admission Fees:</b> ${course.admission_fees}</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={toggleModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Join Now Modal */}
      {showJoin && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={toggleJoin}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Join {course.course_name}</h5>
                <button className="btn-close" onClick={toggleJoin}></button>
              </div>
              <div className="modal-body">
                {/* Example join form */}
                <form>
                  <div className="mb-3">
                    <label className="form-label">Your Name</label>
                    <input type="text" className="form-control" placeholder="Enter your name" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="Enter your email" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input type="text" className="form-control" placeholder="Enter your phone" />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={toggleJoin}>
                  Close
                </button>
                <button className="btn btn-success">Submit</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CourseCardWithDetails;
