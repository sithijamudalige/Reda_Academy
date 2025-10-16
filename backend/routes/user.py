# routes/user.py
from flask import Blueprint, jsonify, session
from models import User, db
from werkzeug.security import generate_password_hash
from flask import request
user_bp = Blueprint("user_bp", __name__)

# -------------------------------
# GET all users (Admin only)
# -------------------------------
@user_bp.route("/", methods=["GET"])
def get_all_users():
    # Check admin session
    if not session.get("super_admin"):
        return jsonify({"message": "Unauthorized"}), 401

    users = User.query.all()

    result = [
        {
            "id": u.id,
            "username": u.username,
            "full_name": u.full_name,
            "email": u.email,
            "role": u.role,
            "initials": u.initials,
            "contact_number": u.contact_number,
            "address": u.address,
            "guardian_name": u.guardian_name,
            "guardian_number": u.guardian_number,
            "image_url": f"http://localhost:5000/uploads/users/{u.image_filename}" if u.image_filename else None,
            "created_at": u.created_at.strftime("%Y-%m-%d %H:%M:%S"),
        }
        for u in users
    ]

    return jsonify(result)


# -------------------------------
# DELETE user
# -------------------------------
@user_bp.route("/<int:id>", methods=["DELETE"])
def delete_user(id):
    if not session.get("super_admin"):
        return jsonify({"message": "Unauthorized"}), 401

    user = User.query.get_or_404(id)
    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": "User deleted successfully"})




# ----------------- UPDATE USER -----------------
@user_bp.route("/<int:id>", methods=["PUT"])
def update_user(id):
    # Optional: check if super_admin or admin
    if not session.get("super_admin"):
        return jsonify({"error": "Unauthorized"}), 401

    user = User.query.get_or_404(id)

    # Handle FormData (text fields + optional file)
    data = request.form  # not request.get_json()
    file = request.files.get("profile_pic")  # from frontend FormData

    # Update fields
    updatable_fields = [
        "full_name", "username", "initials", "email", "role",
        "contact_number", "address", "guardian_name", "guardian_number", "password"
    ]

    for field in updatable_fields:
        if field in data and data[field] is not None:
            if field == "password" and data[field] != "":
                user.password_hash = generate_password_hash(data[field])
            else:
                setattr(user, field, data[field])

    # Handle optional image upload
    if file:
        import os
        from werkzeug.utils import secure_filename

        upload_folder = "uploads/users"
        os.makedirs(upload_folder, exist_ok=True)

        filename = secure_filename(file.filename)
        file.save(os.path.join(upload_folder, filename))

        user.image_filename = filename  # store filename in DB

    try:
        db.session.commit()
        return jsonify({"message": "User updated successfully!"})
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Failed to update user: {str(e)}"}), 500

    
    # -------------------------------
# GET single user by ID
# -------------------------------
@user_bp.route("/<int:id>", methods=["GET"])
def get_user_by_id(id):
    # Check admin session
    if not session.get("super_admin"):
        return jsonify({"message": "Unauthorized"}), 401

    user = User.query.get_or_404(id)

    user_data = {
        "id": user.id,
        "username": user.username,
        "full_name": user.full_name,
        "email": user.email,
        "role": user.role,
        "initials": user.initials,
        "contact_number": user.contact_number,
        "address": user.address,
        "guardian_name": user.guardian_name,
        "guardian_number": user.guardian_number,
        "image_url": f"http://localhost:5000/uploads/users/{user.image_filename}" if user.image_filename else None,
        "created_at": user.created_at.strftime("%Y-%m-%d %H:%M:%S"),
    }

    return jsonify(user_data)
