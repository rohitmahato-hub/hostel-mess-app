import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Utensils,
  MessageSquare,
  AlertCircle,
  LogOut
} from "lucide-react";

function AdminLayout() {

  const navigate = useNavigate();

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">

        <h2>MessMate</h2>

        <p className="sidebar-subtitle">
          ADMIN PORTAL
        </p>

        <nav>

          <NavLink to="/admin/dashboard">
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/meals">
            <Utensils size={18} />
            Manage Meals
          </NavLink>

          <NavLink to="/admin/feedback">
            <MessageSquare size={18} />
            Feedback
          </NavLink>

          <NavLink to="/admin/complaints">
            <AlertCircle size={18} />
            Complaints
          </NavLink>

        </nav>

        <button
          className="logout-btn"
          onClick={() => navigate("/")}
        >
          <LogOut size={18} />
          Logout
        </button>

      </aside>

      <main className="admin-content">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;