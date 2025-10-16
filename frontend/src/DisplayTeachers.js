import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DisplayTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const navigate = useNavigate();

  const fetchTeachers = async () => {
    try {
      // Login first
      const loginRes = await fetch("http://localhost:5000/api/super-admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: "reda", password: "20180807" }),
      });

      if (loginRes.status !== 200) {
        console.error("Super Admin login failed");
        setTeachers([]);
        return;
      }

      // Fetch teachers
      const res = await fetch("http://localhost:5000/api/teachers/", { credentials: "include" });
      const data = await res.json();

      if (Array.isArray(data)) setTeachers(data);
      else {
        setTeachers([]);
        console.error("Unexpected teachers response:", data);
      }
    } catch (err) {
      console.error("Error fetching teachers:", err);
      setTeachers([]);
    }
  };

  useEffect(() => { fetchTeachers(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) return;

    try {
      await fetch(`http://localhost:5000/api/teachers/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      fetchTeachers(); // refresh list
    } catch (err) {
      console.error("Error deleting teacher:", err);
    }
  };

  const closeModal = () => setSelectedTeacher(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Teachers</h2>
      <button onClick={() => navigate("/teachers/add")} style={{ padding: "10px", marginBottom: "20px" }}>
        Add Teacher
      </button>

      <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", cursor: "pointer" }}>
        <thead>
          <tr>
            <th>Profile</th>
            <th>Name</th>
            <th>Module</th>
            <th>Username</th>
            <th>Rate/hr</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(teachers) && teachers.length > 0 ? (
            teachers.map((t) => (
              <tr key={t.id} onClick={() => setSelectedTeacher(t)}>
                <td>
                  {t.profile_picture ? (
                    <img src={t.profile_picture} alt="Profile" style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }} />
                  ) : (
                    <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#ccc", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "12px", color: "#fff" }}>
                      N/A
                    </div>
                  )}
                </td>
                <td>{t.lecturer_name}</td>
                <td>{t.module_name}</td>
                <td>{t.username}</td>
                <td>{t.rate_per_hour}</td>
                <td>
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/teachers/update/${t.id}`); }}>Edit</button>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(t.id); }}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No teachers found or not authorized.</td>
            </tr>
          )}
        </tbody>
      </table>

      {selectedTeacher && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" }} onClick={closeModal}>
          <div style={{ background: "white", padding: "20px", borderRadius: "10px", width: "400px" }} onClick={(e) => e.stopPropagation()}>
            <h3>{selectedTeacher.lecturer_name}</h3>
            {selectedTeacher.profile_picture && <img src={selectedTeacher.profile_picture} alt="Profile" style={{ width: "100px", height: "100px", borderRadius: "50%" }} />}
            <p><b>Address:</b> {selectedTeacher.address || "N/A"}</p>
            <p><b>Telephone:</b> {selectedTeacher.telephone || "N/A"}</p>
            <p><b>Qualification:</b> {selectedTeacher.qualification || "N/A"}</p>
            <p><b>Module:</b> {selectedTeacher.module_name || "N/A"}</p>
            <p><b>Hours Allocated:</b> {selectedTeacher.no_of_hours_allocated || "N/A"}</p>
            <p><b>Rate per Hour:</b> {selectedTeacher.rate_per_hour}</p>
            <p><b>Username:</b> {selectedTeacher.username}</p>
            <button onClick={closeModal} style={{ marginTop: "10px" }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisplayTeachers;
