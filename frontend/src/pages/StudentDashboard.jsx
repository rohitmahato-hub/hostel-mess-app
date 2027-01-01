import {
  Utensils,
  Star,
  MessageSquare,
  AlertCircle
} from "lucide-react";

function StudentDashboard() {
  return (
    <div className="dashboard-page">

      <header className="dashboard-header">

        <div>
          <h1>Good Morning, Student! 👋</h1>
          <p>Here's what's happening in your mess today.</p>
        </div>

        <div className="student-profile">
          <span>RS</span>

          <div>
            <h4>Student</h4>
            <p>Hostel Resident</p>
          </div>
        </div>

      </header>

      <section className="stats-grid">

        <div className="stat-card">
          <Utensils />
          <h3>3</h3>
          <p>Today's Meals</p>
        </div>

        <div className="stat-card">
          <Star />
          <h3>4.5</h3>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          <MessageSquare />
          <h3>8</h3>
          <p>Feedback Submitted</p>
        </div>

        <div className="stat-card">
          <AlertCircle />
          <h3>2</h3>
          <p>Pending Complaints</p>
        </div>

      </section>

      <section className="meal-section">

        <h2>Today's Meal Schedule</h2>

        <div className="meal-grid">

          <div className="meal-card">
            <span>🌅 Breakfast</span>
            <h3>Poha, Bread & Tea</h3>
            <p>7:30 AM - 9:00 AM</p>
          </div>

          <div className="meal-card">
            <span>☀️ Lunch</span>
            <h3>Rice, Dal & Paneer</h3>
            <p>12:30 PM - 2:00 PM</p>
          </div>

          <div className="meal-card">
            <span>🌙 Dinner</span>
            <h3>Roti, Sabzi & Rice</h3>
            <p>7:30 PM - 9:00 PM</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default StudentDashboard;