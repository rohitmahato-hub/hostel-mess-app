import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Utensils,
  MessageSquare,
  AlertCircle,
  LogOut
} from "lucide-react";

function StudentLayout() {
    const navigate = useNavigate();

  return (
    <div className="student-layout">

      <aside className="sidebar">

        <h2>MessMate</h2>

        <p className="sidebar-subtitle">
          STUDENT PORTAL
        </p>

        <nav>

          <NavLink to="/student/dashboard">
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/student/menu">
            <Utensils size={18} />
            Mess Menu
          </NavLink>

          <NavLink to="/student/feedback">
            <MessageSquare size={18} />
            Feedback
          </NavLink>

          <NavLink to="/student/complaints">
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

      <main className="dashboard-content">

        <Outlet />

      </main>

    </div>
  );
}

export default StudentLayout;