from flask import Blueprint, jsonify, request, session
from models import db, Student
from datetime import datetime

# Single Blueprint definition
student_bp = Blueprint("student_bp", __name__)

# ----------------------------
# Get all students
# ----------------------------
@student_bp.route("/api/students/", methods=["GET"])
def get_all_students():
    try:
        students = Student.query.all()
        return jsonify([s.to_dict() for s in students]), 200
    except Exception as e:
        print("Error fetching students:", e)
        return jsonify({"error": "Failed to fetch students"}), 500


# ----------------------------
# Get single student by ID
# ----------------------------
@student_bp.route("/api/students/<int:id>", methods=["GET"])
def get_student(id):
    student = Student.query.get(id)
    if not student:
        return jsonify({"error": "Student not found"}), 404
    return jsonify(student.to_dict()), 200


# ----------------------------
# Delete student by ID
# ----------------------------
@student_bp.route("/api/students/<int:id>", methods=["DELETE"])
def delete_student(id):
    try:
        student = Student.query.get(id)
        if not student:
            return jsonify({"error": "Student not found"}), 404

        db.session.delete(student)
        db.session.commit()
        return jsonify({"message": "Student deleted successfully"}), 200
    except Exception as e:
        db.session.rollback()
        print("Error deleting student:", e)
        return jsonify({"error": "Failed to delete student"}), 500


# ----------------------------
# Update student by ID
# ----------------------------
@student_bp.route("/api/students/<int:id>", methods=["PUT"])
def update_student(id):
    if not session.get("super_admin"):
        return jsonify({"error": "Unauthorized"}), 401

    student = Student.query.get_or_404(id)
    data = request.get_json()

    try:
        # Required fields
        if "username" in data:
            student.username = data["username"]
        if "user_id" in data:
            student.user_id = int(data["user_id"])
        if "course_id" in data:
            student.course_id = int(data["course_id"])

        # Optional fields
        student.batch = data.get("batch", student.batch)

        # Convert date strings to datetime
        if data.get("enrollment_date"):
            student.enrollment_date = datetime.strptime(data["enrollment_date"], "%Y-%m-%d")
        if data.get("admission_payment_date"):
            student.admission_payment_date = datetime.strptime(
                data["admission_payment_date"], "%Y-%m-%d"
            )

        student.installment_1_date = data.get("installment_1_date", student.installment_1_date)
        student.installment_2_date = data.get("installment_2_date", student.installment_2_date)
        student.installment_3_date = data.get("installment_3_date", student.installment_3_date)
        student.installment_4_date = data.get("installment_4_date", student.installment_4_date)

        db.session.commit()
        return jsonify({"message": "Student updated successfully!"})
    except Exception as e:
        db.session.rollback()
        print("Error updating student:", e)
        return jsonify({"error": str(e)}), 500

# ----------------------------
# Add new student
# ----------------------------
@student_bp.route("/api/students", methods=["POST"])
def add_student():
    try:
        data = request.get_json()
        print("Received student data:", data)

        # Required fields
        required_fields = ["user_id", "course_id", "batch"]
        for field in required_fields:
            if field not in data or not data[field]:
                return jsonify({"error": f"Missing required field: {field}"}), 400

        # Create student object
        student = Student(
            user_id=int(data["user_id"]),
            course_id=int(data["course_id"]),
            username=data.get("username", ""),  # optional
            batch=data["batch"],
            enrollment_date=datetime.strptime(data["enrollment_date"], "%Y-%m-%d") if data.get("enrollment_date") else None,
            admission_payment_date=datetime.strptime(data["admission_payment_date"], "%Y-%m-%d") if data.get("admission_payment_date") else None,
            installment_1_date=datetime.strptime(data["installment_1_date"], "%Y-%m-%d") if data.get("installment_1_date") else None,
            installment_2_date=datetime.strptime(data["installment_2_date"], "%Y-%m-%d") if data.get("installment_2_date") else None,
            installment_3_date=datetime.strptime(data["installment_3_date"], "%Y-%m-%d") if data.get("installment_3_date") else None,
            installment_4_date=datetime.strptime(data["installment_4_date"], "%Y-%m-%d") if data.get("installment_4_date") else None,
        )

        db.session.add(student)
        db.session.commit()

        return jsonify({"message": "Student added successfully!", "student": student.to_dict()}), 201

    except Exception as e:
        db.session.rollback()
        print("Error adding student:", e)
        return jsonify({"error": f"Failed to add student: {str(e)}"}), 500