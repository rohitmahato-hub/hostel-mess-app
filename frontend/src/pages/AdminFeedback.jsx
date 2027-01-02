import { useState } from "react";
import { Star, MessageSquare, Search } from "lucide-react";

function AdminFeedback() {

  // Sample feedback data
  const [feedbackList, setFeedbackList] = useState([
    {
      id: 1,
      student: "Rahul Kumar",
      meal: "Breakfast",
      rating: 5,
      comment: "The breakfast was delicious and fresh."
    },
    {
      id: 2,
      student: "Amit Singh",
      meal: "Lunch",
      rating: 3,
      comment: "Food quality was average. Dal needed improvement."
    },
    {
      id: 3,
      student: "Priya Sharma",
      meal: "Dinner",
      rating: 4,
      comment: "Good food, but the quantity could be better."
    },
    {
      id: 4,
      student: "Rohit Verma",
      meal: "Breakfast",
      rating: 2,
      comment: "The food was cold when served."
    },
    {
      id: 5,
      student: "Ankit Raj",
      meal: "Lunch",
      rating: 5,
      comment: "Excellent lunch today!"
    }
  ]);

  const [search, setSearch] = useState("");
  const [selectedRating, setSelectedRating] = useState("All");

  // Filter feedback
  const filteredFeedback = feedbackList.filter((item) => {

    const matchesSearch =
      item.student.toLowerCase().includes(search.toLowerCase()) ||
      item.meal.toLowerCase().includes(search.toLowerCase());

    const matchesRating =
      selectedRating === "All" ||
      item.rating === Number(selectedRating);

    return matchesSearch && matchesRating;

  });

  // Calculate average rating
  const averageRating =
    feedbackList.length > 0
      ? (
          feedbackList.reduce((total, item) => total + item.rating, 0) /
          feedbackList.length
        ).toFixed(1)
      : "0.0";

  return (

    <div className="admin-feedback-page">

      {/* Page Header */}

      <div className="page-header">

        <h1>Student Feedback ⭐</h1>

        <p>
          Monitor student opinions and improve mess food quality.
        </p>

      </div>

      {/* Statistics */}

      <section className="feedback-stats">

        <div className="feedback-stat-card">

          <MessageSquare />

          <h2>{feedbackList.length}</h2>

          <p>Total Feedback</p>

        </div>

        <div className="feedback-stat-card">

          <Star />

          <h2>{averageRating} / 5</h2>

          <p>Average Rating</p>

        </div>

      </section>

      {/* Search and Filter */}

      <section className="feedback-controls">

        <div className="feedback-search">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search student or meal..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

        </div>

        <select
          value={selectedRating}
          onChange={(event) => setSelectedRating(event.target.value)}
        >

          <option value="All">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>

        </select>

      </section>

      {/* Feedback List */}

      <section className="feedback-list">

        <h2>Recent Student Feedback</h2>

        {filteredFeedback.length === 0 ? (

          <p className="no-feedback">
            No feedback found.
          </p>

        ) : (

          filteredFeedback.map((item) => (

            <div className="feedback-card" key={item.id}>

              <div className="feedback-card-top">

                <div>

                  <h3>{item.student}</h3>

                  <span>{item.meal}</span>

                </div>

                <div className="feedback-rating">

                  <Star size={17} />

                  <strong>{item.rating}/5</strong>

                </div>

              </div>

              <p>{item.comment}</p>

            </div>

          ))

        )}

      </section>

    </div>

  );

}

export default AdminFeedback;