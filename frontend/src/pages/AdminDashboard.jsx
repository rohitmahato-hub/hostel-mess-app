import {
  Users,
  Utensils,
  MessageSquare,
  AlertCircle
} from "lucide-react";

function AdminDashboard() {

  return (
    <div className="admin-dashboard">

      <header className="admin-header">

        <div>
          <h1>Admin Dashboard 👋</h1>
          <p>Welcome to MessMate management portal.</p>
        </div>

        <div className="admin-profile">
          <span>AD</span>
          <div>
            <h4>Administrator</h4>
            <p>Mess Manager</p>
          </div>
        </div>

      </header>

      <section className="admin-stats">

        <div className="admin-stat-card">
          <Users />
          <h2>250</h2>
          <p>Total Students</p>
        </div>

        <div className="admin-stat-card">
          <Utensils />
          <h2>3</h2>
          <p>Today's Meals</p>
        </div>

        <div className="admin-stat-card">
          <MessageSquare />
          <h2>48</h2>
          <p>Total Feedback</p>
        </div>

        <div className="admin-stat-card">
          <AlertCircle />
          <h2>12</h2>
          <p>Pending Complaints</p>
        </div>

      </section>

      <section className="admin-welcome">

        <h2>Mess Management Overview</h2>

        <p>
          Manage daily meals, monitor student feedback,
          and resolve complaints from one place.
        </p>

      </section>

    </div>
  );
}

export default AdminDashboard;