import React from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Book,
  Users,
  UserCircle2,
} from "lucide-react";

export default function SuperAdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 text-center border-b">
          <h1 className="text-2xl font-bold text-blue-600">Super Admin</h1>
        </div>

        <nav className="mt-4">
          {/* Dashboard */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center w-full px-4 py-2 text-left hover:bg-blue-100"
          >
            <LayoutDashboard className="mr-2 h-5 w-5" />
            Dashboard
          </button>

          {/* Teachers */}
          <button
            onClick={() => navigate("/teachers")}
            className="flex items-center w-full px-4 py-2 text-left hover:bg-blue-100"
          >
            <GraduationCap className="mr-2 h-5 w-5" />
            Teachers
          </button>

          {/* Courses */}
          <button
            onClick={() => navigate("/courses")}
            className="flex items-center w-full px-4 py-2 text-left hover:bg-blue-100"
          >
            <Book className="mr-2 h-5 w-5" />
            Courses
          </button>

          {/* Admin Users */}
          <button
            onClick={() => navigate("/admin-users")}
            className="flex items-center w-full px-4 py-2 text-left hover:bg-blue-100"
          >
            <UserCircle2 className="mr-2 h-5 w-5" />
            Admin Users
          </button>

          {/* Students */}
          <button
            onClick={() => navigate("/admin-students")}
            className="flex items-center w-full px-4 py-2 text-left hover:bg-blue-100"
          >
            <Users className="mr-2 h-5 w-5" />
            Students
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <h2 className="text-xl font-semibold text-gray-700">
          Select a module from the sidebar
        </h2>
      </div>
    </div>
  );
}
