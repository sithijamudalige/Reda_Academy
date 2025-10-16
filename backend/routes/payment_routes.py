from flask import Blueprint, request, jsonify, session
from models import User, db
from datetime import datetime
from models import Student, Course

payment_routes = Blueprint("payment_routes", __name__)

payment_routes = Blueprint("payment_routes", __name__)

@payment_routes.route("/payment/success", methods=["POST"])
def payment_success():
    """
    Handle successful payment and update user role to 'student'.
    Also create a record in the Student table.
    Expects JSON: { "course_id": 123 }
    """
    data = request.get_json()
    course_id = data.get("course_id")

    if not course_id:
        return jsonify({"msg": "course_id is required"}), 400

    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"msg": "User not logged in"}), 401

    user = User.query.get(user_id)
    course = Course.query.get(course_id)

    if not user:
        return jsonify({"msg": "User not found"}), 404
    if not course:
        return jsonify({"msg": "Course not found"}), 404

    try:
        # 1️⃣ Update role
        user.role = "student"

        # 2️⃣ Create student record
        student = Student(
            user_id=user.id,
            username=user.username,
            course_id=course.id,
            batch="No batch yet",
            enrollment_date=datetime.utcnow(),
            admission_payment_date=datetime.utcnow(),
            installment_1_date="empty now",
            installment_2_date="empty now",
            installment_3_date="empty now",
            installment_4_date="empty now",
        )

        db.session.add(student)
        db.session.commit()

        return jsonify({
            "msg": "Payment successful, role updated and student record created",
            "user": {"id": user.id, "username": user.username, "role": user.role},
            "student": student.to_dict(),
        }), 200

    except Exception as e:
        db.session.rollback()
        print("Payment error:", e)
        return jsonify({"msg": "Database error", "error": str(e)}), 500
# ----------------------------
# Add new student and update user role
# ----------------------------
student_bp = Blueprint("student_bp", __name__)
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

        # Fetch the user
        user = User.query.get(data["user_id"])
        if not user:
            return jsonify({"error": "User not found"}), 404

        # Create student object
        student = Student(
            user_id=int(data["user_id"]),
            course_id=int(data["course_id"]),
            username=data.get("username", user.username),
            batch=data["batch"],
            enrollment_date=datetime.strptime(data["enrollment_date"], "%Y-%m-%d") if data.get("enrollment_date") else None,
            admission_payment_date=datetime.strptime(data["admission_payment_date"], "%Y-%m-%d") if data.get("admission_payment_date") else None,
            installment_1_date=datetime.strptime(data["installment_1_date"], "%Y-%m-%d") if data.get("installment_1_date") else None,
            installment_2_date=datetime.strptime(data["installment_2_date"], "%Y-%m-%d") if data.get("installment_2_date") else None,
            installment_3_date=datetime.strptime(data["installment_3_date"], "%Y-%m-%d") if data.get("installment_3_date") else None,
            installment_4_date=datetime.strptime(data["installment_4_date"], "%Y-%m-%d") if data.get("installment_4_date") else None,
        )

        db.session.add(student)

        # Update user role to 'student'
        user.role = "student"

        db.session.commit()

        return jsonify({
            "message": "Student added successfully and user role updated to 'student'!",
            "student": student.to_dict(),
            "user": {"id": user.id, "username": user.username, "role": user.role}
        }), 201

    except Exception as e:
        db.session.rollback()
        print("Error adding student:", e)
        return jsonify({"error": f"Failed to add student: {str(e)}"}), 500
