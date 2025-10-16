// Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    full_name: "",
    email: "",
    password: "",
    contact_number: "",
    address: "",
    guardian_name: "",
    guardian_number: "",
    initials: "",
    image: null, // File object for profile picture
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) data.append(key, formData[key]);
      });

      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        body: data,
      });

      const resData = await response.json();

      if (response.ok) {
        setMessage("✅ " + resData.message);
        setFormData({
          username: "",
          full_name: "",
          email: "",
          password: "",
          contact_number: "",
          address: "",
          guardian_name: "",
          guardian_number: "",
          initials: "",
          image: null,
        });

        // Redirect to login after a short delay
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage("❌ " + (resData.error || "Registration failed"));
      }
    } catch (error) {
      console.error("Signup error:", error);
      setMessage("⚠️ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        {message && (
          <div
            className={`p-2 mb-4 text-center rounded ${
              message.startsWith("✅")
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {[
            { name: "username", placeholder: "Username" },
            { name: "full_name", placeholder: "Full Name" },
            { name: "email", placeholder: "Email", type: "email" },
            { name: "password", placeholder: "Password", type: "password" },
            { name: "contact_number", placeholder: "Contact Number" },
            { name: "address", placeholder: "Address" },
            { name: "guardian_name", placeholder: "Guardian Name" },
            { name: "guardian_number", placeholder: "Guardian Number" },
            { name: "initials", placeholder: "Initials" },
          ].map((field) => (
            <input
              key={field.name}
              type={field.type || "text"}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required={["username", "full_name", "email", "password"].includes(field.name)}
            />
          ))}

          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
          >
            {loading ? "Registering..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-500 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
