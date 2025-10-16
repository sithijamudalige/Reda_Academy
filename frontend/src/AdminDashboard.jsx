function AdminDashboard() {
  const role = localStorage.getItem("role");
  
  if (role !== "admin") {
    return <h2>Access Denied</h2>;
  }

  return <h1>Welcome Admin!</h1>;
}

export default AdminDashboard;
    